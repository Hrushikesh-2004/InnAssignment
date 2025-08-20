import { CreateUserDto } from "../DTO/createUser.dto";
import { Helper } from "../models/helperModel";
import { UpdateUserDto } from "../DTO/updateUser.dto";
import { PipelineStage } from 'mongoose';


export class HelperRepository {

    async createHelper(dto: CreateUserDto) {
        const helper = new Helper(dto);
        return await helper.save();
    }

    async findAll(skip: number, limit: number) {
        const [helpers, total] = await Promise.all([
            Helper.find()
                .skip(skip)
                .limit(limit)
                .exec(),
            Helper.countDocuments()
        ])

        console.log(helpers.length);
        return {
            users: helpers,
            hasMore: skip + limit < total,
            start: skip,
            total: total
        }
    }

    async findById(id: string) {
        return await Helper.findById(id);
    }

    async updateHelper(id: string, dto: UpdateUserDto) {
        return await Helper.findByIdAndUpdate(
            id,
            { $set: dto },
            { new: true,
             omitUndefined: true  //prevents overwriting fields which are undefined, (for files)
            }
        );
    }

    async deleteHelper(id: string) {
        return await Helper.findByIdAndDelete(id)
    }

    async filterHelpers(skip: number, limit: number, searchTerm: string, services: string[], organizations: string[], sortBy: string) {

        const matchFilters: any = {};

        if (services.length > 0) {
            matchFilters.serviceType = { $in: services };
        }

        if (organizations.length > 0) {
            matchFilters.orgName = { $in: organizations };
        }

        if (searchTerm) {
            matchFilters.$or = [
                { fullName: { $regex: searchTerm, $options: 'i' } },
                { phone: { $regex: searchTerm, $options: 'i' } },
                { employeeId: { $regex: searchTerm, $options: 'i' } }
            ];
        }

        const sortFieldMap: Record<string, string> = {
            id: 'employeeId',
            name: 'fullName'
        };

        const sortField = sortFieldMap[sortBy] || 'employeeId';

        const sortObj: Record<string, 1 | -1> = {};
        sortObj[sortField] = 1;

        const pipeline: PipelineStage[] = [
            {
                $facet: {
                    totalCount: [{ $count: 'total' }],
                    filteredResults: [
                        { $match: matchFilters },
                        { $sort: sortObj }, 
                        { $skip: skip },
                        { $limit: limit }
                    ]
                }
            }
        ];

        const result = await Helper.aggregate(pipeline);
        const total = await Helper.countDocuments();
        const users = result[0].filteredResults;

        return {
            users,
            hasMore: skip + limit < total ? true : false,
            start: skip,
            total
        };


    }
}
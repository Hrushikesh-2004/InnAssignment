import { CreateUserDto } from "../DTO/createUser.dto";
import { UpdateUserDto } from "../DTO/updateUser.dto";
import { HelperRepository } from "../Repository/helper.repository";
import  QRCode  from "qrcode";

export class HelperService{

    constructor(private helperRepo: HelperRepository){}

    async createHelper(dto: CreateUserDto){
        if (dto.languages.length === 0) throw new Error('Select at least one language');

        const helper = await this.helperRepo.createHelper(dto);

        const qrText = `${helper.employeeId}, ${helper.fullName}, ${helper.serviceType}`;
        const qrCodeData = await QRCode.toDataURL(qrText);
        helper.qrCode = qrCodeData;
        
        return await helper.save();
    }

    async updateHelper(id: string, dto: UpdateUserDto){
        return await this.helperRepo.updateHelper(id, dto)
    }

    async getHelperById(id: string){
        return await this.helperRepo.findById(id);
    }

    async getAllUsers(skip: number, limit: number){
        return await this.helperRepo.findAll(skip, limit);
    }

    async deleteHelper(id: string){
        return await this.helperRepo.deleteHelper(id);
    }

    async filterHelpers(skip: number, limit: number, searchTerm: string, services: string[], organizations: string[], sortBy: string){
        return await this.helperRepo.filterHelpers(skip, limit, searchTerm, services, organizations, sortBy);
    }
}

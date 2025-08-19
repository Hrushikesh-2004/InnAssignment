import { Request, Response } from "express";
import { CreateUserDto } from "../DTO/createUser.dto";
import { UpdateUserDto } from "../DTO/updateUser.dto";
import { HelperService } from "../services/helper.service";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";

export class HelperController {
  constructor(private helperService: HelperService) {}

  static getFilePath(file: Express.Multer.File) {
    return `http://localhost:5000/uploads/${file.filename}`;
  }



  createHelper = async (req: Request, res: Response) => {
    
    if (typeof req.body.languages === 'string') {
      req.body.languages = JSON.parse(req.body.languages);
    }

    const dto = plainToClass(CreateUserDto, req.body);
    const errors = await validate(dto);

    if (errors.length > 0) {
    // Extract readable messages
    const messages = errors.flatMap(err => {
        return err.constraints ? Object.values(err.constraints) : [];
    });

    return res.status(400).json({
        message: 'Validation Failed',
        errors: messages
    });
    }
    
    try {
      const files = req.files as { [fieldName: string]: Express.Multer.File[] };

      if (files?.profilePic?.[0]) {
        dto.profilePic =  HelperController.getFilePath(files.profilePic[0]);
      }

      if (files?.kycDoc?.[0]) {
        dto.kycDoc =  HelperController.getFilePath(files.kycDoc[0]);
      }

      if (files?.otherDocs?.[0]) {
        dto.otherDocs =  HelperController.getFilePath(files.otherDocs[0]);
      }

      const helper = await this.helperService.createHelper(dto);
      res.status(201).json(helper);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : error });
    }
  };

  updateHelper = async (req: Request, res: Response) => {
    
    if (typeof req.body.languages === 'string') {
      req.body.languages = JSON.parse(req.body.languages);
    }

    const dto = plainToClass(UpdateUserDto, req.body);
    const id = req.params.id;
    const errors = await validate(dto);
    
    if (errors.length > 0) {
    const messages = errors.flatMap(err => {
        return err.constraints ? Object.values(err.constraints) : [];
    });

    return res.status(400).json({
        message: 'Validation Failed',
        errors: messages
    });
    }

    try {
      const files = req.files as { [fieldName: string]: Express.Multer.File[] };

      if (files?.profilePic?.[0]) {
        dto.profilePic =  HelperController.getFilePath(files.profilePic[0]);
      }

      if (files?.kycDoc?.[0]) {
        dto.kycDoc =  HelperController.getFilePath(files.kycDoc[0]);
      }

      if (files?.otherDocs?.[0]) {
        dto.otherDocs =  HelperController.getFilePath(files.otherDocs[0]);
      }


      const helper = await this.helperService.updateHelper(id, dto);
      res.status(201).json(helper);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : error });
    }
  };

  getAllUsers = async (req: Request, res: Response) => {

    const skip: number = parseInt(req.query.skip as string) || 0;
    const limit = parseInt(req.query.limit as string) || 10;

    const response = await this.helperService.getAllUsers(skip, limit);
    res.json(response)
  };

  getUserById = async (req: Request, res: Response) => {
    try {
      const user = await this.helperService.getHelperById(req.params.id);
      res.json(user);
    } catch (err: any) {
      res.status(404).json({ message: err.message });
    }
  };

  deleteUser = async (req: Request, res: Response) => {
    try {
      await this.helperService.deleteHelper(req.params.id);
      res.status(204).json({ message: "Deleted Helper successfully" });
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  };

  filterHelpers = async (req: Request, res: Response) => {
    try {
      const {skip, limit, searchTerm, services, organizations, sortBy} = req.body;

      const result = await this.helperService.filterHelpers(skip, limit, searchTerm, services, organizations, sortBy);
      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({ error: "Internal Server Error" });
    }
  };
}


import { Request, Response } from "express";
import personService from "../services/personService";

export const getUserPeopleByRole = async (req: Request, res: Response) => {
  try {
    const people = await personService.getUserPeopleByRole(req.params.userId, req.params.role);
    res.status(200).json(people);
  } catch (error) {
    res.status(500).json(`אירעה שגיאה בעת טעינת האובייקטים: ${error.message}`);
  }
};

export const addPerson = async (req: Request, res: Response) => {
  try {
    const newPerson = await personService.addPerson(req.body);
    res.status(200).json(newPerson);
  } catch (error) {
    res.status(500).json(`אירעה שגיאה בעת הוספת האובייקט: ${error.message}`);
  }
};

export const updatePersonDetails = async (req: Request, res: Response) => {
  try {
    const updatedPerson = await personService.updatePersonDetails(req.params.personId, req.body);
    res.status(200).json(updatedPerson);
  } catch (error) {
    res.status(500).json(`אירעה שגיאה בעת עדכון פרטי האובייקט: ${error.message}`);
  }
};

export const addTransaction = async (req: Request, res: Response) => {
  try {
    const updatedPerson = await personService.addTransaction(req.params.personId, req.body);
    res.status(200).json(updatedPerson);
  } catch (error) {
    res.status(500).json(`אירעה שגיאה בעת הוספת תנועה: ${error.message}`);
  }
};

export const deletePerson = async (req: Request, res: Response) => {
  try {
    const deletedPerson = await personService.deletePerson(req.params.personId);
    res.status(200).json(deletedPerson);
  } catch (error) {
    res.status(500).json(`אירעה שגיאה בעת מחיקת האובייקט: ${error.message}`);
  }
};

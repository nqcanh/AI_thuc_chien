import { z } from "zod";

export const RoleSchema = z.enum(["PM", "BA", "FE", "BE"]);
export type Role = z.infer<typeof RoleSchema>;

export const RoleFilterSchema = z.enum(["All", "PM", "BA", "FE", "BE"]);
export type RoleFilter = z.infer<typeof RoleFilterSchema>;

export const ProjectSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
});
export type Project = z.infer<typeof ProjectSchema>;

export const ContactLinksSchema = z.object({
  email: z.string().email(),
  linkedin: z.string().url().optional().or(z.literal("")),
  github: z.string().url().optional().or(z.literal("")),
});
export type ContactLinks = z.infer<typeof ContactLinksSchema>;

export const MemberSummarySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: RoleSchema,
  roleTitle: z.string().min(1),
  avatarUrl: z.string().url(),
  bio: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
});
export type MemberSummary = z.infer<typeof MemberSummarySchema>;

export const MemberDetailSchema = MemberSummarySchema.extend({
  experience: z.string().min(1),
  featuredProjects: z.array(ProjectSchema),
  contactLinks: ContactLinksSchema,
});
export type MemberDetail = z.infer<typeof MemberDetailSchema>;

export const MembersResponseSchema = z.object({
  members: z.array(MemberSummarySchema),
});
export type MembersResponse = z.infer<typeof MembersResponseSchema>;

export const MemberDetailResponseSchema = z.object({
  member: MemberDetailSchema,
});
export type MemberDetailResponse = z.infer<typeof MemberDetailResponseSchema>;

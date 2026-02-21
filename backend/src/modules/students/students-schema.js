const { z } = require("zod");

const positiveInteger = z.number().int().positive();
const positiveQueryInteger = z.coerce.number({
    invalid_type_error: "Must be a number"
}).int().positive();

const createStudentSchema = z.object({
    body: z.object({
        name: z.string().min(1, 'Name is required'),
        email: z.string().email('Invalid email'),
        class_name: z.string().optional(),
        section_name: z.string().optional(),
        roll: positiveInteger.optional()
    })
});

const updateStudentSchema = createStudentSchema.extend({
    params: z.object({
        id: positiveInteger
    })
});

const studentStatusSchema = z.object({
    params: z.object({
        id: positiveInteger
    }),
    body: z.object({
        status: z.boolean('Status must be a boolean value')
    })
});

const getAllStudentsSchema = z.object({
    query: z.object({
        name: z.string().optional(),
        className: z.string().optional(),
        section: z.string().optional(),
        roll: positiveInteger.optional(),
        search: z.string().optional(),
        page: positiveQueryInteger.optional(),
        limit: positiveQueryInteger.optional()
    })
});

module.exports = {
    createStudentSchema,
    updateStudentSchema,
    studentStatusSchema,
    getAllStudentsSchema
};

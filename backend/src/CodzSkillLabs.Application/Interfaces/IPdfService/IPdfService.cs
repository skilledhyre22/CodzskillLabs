using System;
using System.Collections.Generic;
using System.Text;
using CodzSkillLabs.Application.DTOs.Syallabus;

namespace CodzSkillLabs.Application.Interfaces.IPdfService
{
    public interface IPdfService
    {
        byte[] GenerateCurriculumPdf(
            SyllabusResponse syllabus,
            string courseName,
            string cohortName
        );
    }
}
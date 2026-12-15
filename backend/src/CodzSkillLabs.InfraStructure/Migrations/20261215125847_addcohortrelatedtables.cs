using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CodzSkillLabs.InfraStructure.Migrations
{
    /// <inheritdoc />
    public partial class addcohortrelatedtables : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            
           

            migrationBuilder.CreateTable(
                name: "CohortCurriculums",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    CohortId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    WeekNumber = table.Column<int>(type: "int", nullable: false),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false),
                    UpdatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CohortCurriculums", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CohortCurriculums_Cohorts_CohortId",
                        column: x => x.CohortId,
                        principalTable: "Cohorts",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "CohortFAQs",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    CohortId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Question = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Answer = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false),
                    UpdatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CohortFAQs", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CohortFAQs_Cohorts_CohortId",
                        column: x => x.CohortId,
                        principalTable: "Cohorts",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "CohortProjects",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    CohortId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Technologies = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CreatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false),
                    UpdatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CohortProjects", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CohortProjects_Cohorts_CohortId",
                        column: x => x.CohortId,
                        principalTable: "Cohorts",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "CohortSchedules",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    CohortId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Day = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Time = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false),
                    UpdatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CohortSchedules", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CohortSchedules_Cohorts_CohortId",
                        column: x => x.CohortId,
                        principalTable: "Cohorts",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Cohorts_TrainerId",
                table: "Cohorts",
                column: "TrainerId");

            migrationBuilder.CreateIndex(
                name: "IX_CohortCurriculums_CohortId",
                table: "CohortCurriculums",
                column: "CohortId");

            migrationBuilder.CreateIndex(
                name: "IX_CohortFAQs_CohortId",
                table: "CohortFAQs",
                column: "CohortId");

            migrationBuilder.CreateIndex(
                name: "IX_CohortProjects_CohortId",
                table: "CohortProjects",
                column: "CohortId");

            migrationBuilder.CreateIndex(
                name: "IX_CohortSchedules_CohortId",
                table: "CohortSchedules",
                column: "CohortId");

            migrationBuilder.AddForeignKey(
                name: "FK_Cohorts_Trainers_TrainerId",
                table: "Cohorts",
                column: "TrainerId",
                principalTable: "Trainers",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Cohorts_Trainers_TrainerId",
                table: "Cohorts");

           
            migrationBuilder.DropTable(
                name: "CohortCurriculums");

            migrationBuilder.DropTable(
                name: "CohortFAQs");

            migrationBuilder.DropTable(
                name: "CohortProjects");

            migrationBuilder.DropTable(
                name: "CohortSchedules");

            migrationBuilder.DropIndex(
                name: "IX_Cohorts_TrainerId",
                table: "Cohorts");

           

            

            migrationBuilder.DropColumn(
                name: "TrainerId",
                table: "Cohorts");
        }
    }
}

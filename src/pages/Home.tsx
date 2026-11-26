import { useState } from "react"
import { GraduationCap, PencilSparkles, User, BriefcaseBusiness, CircleUser } from "lucide-react"

function Home() {
  const skills = [
    {
      name: "Tools",
      values: ["Linux", "Git", "GitHub"]
    },
    {
      name: "Languages",
      values: ["C", "C++", "JavaScript", "Typescript", "Python", "Bash"]
    },
    {
      name: "Frameworks",
      values: ["TailwindCSS", "GTK"]
    },
    {
      name: "Hardware",
      values: ["Logisim", "Multisim"]
    }
  ]

  const profiles = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/mechobiral/",
    },
    {
      name: "GitHub",
      url: "https://github.com/mechobiral",
    },
  ]

  const education = [
    {
      degree: "BSc (Eng.) in Electrical and Computer Engineering",
      institution: "Rajshahi University of Engineering & Technology",
      year: "2025 - Present",
      comment: "CGPA 3.86 out of 4.00, Expected graduation: 2029"
    },
    {
      degree: "Higher Secondary Certificate",
      institution: "St. Joseph Higher Secondary School, Dhaka-1207",
      year: "2023-2024",
      comment: "GPA 5.00 out of 5.00",
    }
  ]

  const works = [
    {
      industry: "Brittoo.xyz",
      role: "Software Engineer Intern",
      year: "2026 - Present",
      comment: "Through Brittoo.xyz, I have contributed to live services with concurrent users of over 1k"
    },
    {
      industry: "Ongko (অঙ্ক - গণিতপ্রেমীদের আড্ডাখানা)",
      role: "Senior Executive, Dept. of Programming",
      year: "2021 - Present",
      comment: "I have collaborated with others to launch successful activities and events including programming contests."
    }
  ]

  const [readMore, setReadMore] = useState(false)

  return (
    <div className="md:w-2xl lg:w-3xl mx-auto">
      {/* About */}
      <section id="about" className="px-8 sm:px-12 py-6 md:py-8">
        <h2 className="text-lg md:text-xl font-medium mb-4 flex items-center gap-2 text-zinc-200">
          <User size={24} />
          About Me
        </h2>
        <div className="text-justify space-y-2">
          <p>
            Hello! I'm Mehedi Rahman Mahi <span className="text-sm">(alias: <i>mechobiral</i>)</span>, an engineering student, programmer, and FOSS enthusiast with a strong interest in understanding how tech stuffs work under the hood. I've been exploring Linux and open-source software since high school. I enjoy turning ideas into functional projects, experimenting with different technologies, and solving problems through code.&nbsp;
            
            {readMore===false && (
              <span
                className="text-sky-300 hover:underline cursor-pointer text-sm"
                onClick={() => setReadMore(true)}
                >
                Read more...
              </span>
            )}
          </p>

          {readMore && (
            <>
              <p>
                My interests span software development, data structures and algorithms, systems programming, and digital electronics. I'm currently focused on strengthening my fundamentals, improving my problem-solving skills, and learning to build reliable, production-grade software.
              </p>

              <p>
                Outside of programming, I enjoy exploring new concepts, experimenting with technology, and learning things that happen to catch my curiosity.
              </p>
            </>
          )}
        </div>

        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block bg-zinc-300 hover:bg-zinc-100 text-zinc-800 font-medium text-sm py-2 px-4 rounded-full transition-colors duration-300"
          >
          View Resume
        </a>
      </section>

      {/* Skills */}
      <section id="skills" className="px-8 sm:px-12 py-6 md:py-8">
        <h2 className="text-lg md:text-xl font-medium mb-4 flex items-center gap-2 text-zinc-200">
          <PencilSparkles size={20} />
          Skills
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <tbody>
              {skills.map((skill, index) => (
                <tr key={index} className="border-b border-zinc-700 last:border-b-0">
                  <th scope="row" className="px-4 py-3 align-top font-medium text-zinc-200">
                    {skill.name}
                  </th>
                  <td className="px-4 py-3">
                    {skill.values.map((skillname, idx) => {
                      return <>
                        <span
                          className="text-sm"
                          key={idx}>
                            {skillname}
                            {idx!==skill.values.length-1 && <>, </>}
                          </span>
                      </>
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Profiles */}
      <section id="profiles" className="px-8 sm:px-12 py-6 md:py-8">
        <h2 className="text-lg md:text-xl font-medium mb-4 flex items-center gap-2 text-zinc-200">
          <CircleUser size={24} />
          Profiles
        </h2>

        <div className="flex flex-wrap gap-4">
          {profiles.map((profile, index) => (
            <a
              key={index}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-medium py-2 px-4 rounded-full transition-colors duration-150"
            >
              {profile.name}
            </a>
          ))}
        </div>
      </section>

      {/* Work */}
      <section id="work" className="px-8 sm:px-12 py-6 md:py-8">
        <h2 className="text-lg md:text-xl font-medium mb-4 flex items-center gap-2 text-zinc-200">
          <BriefcaseBusiness size={24} />
          Work Experience
        </h2>

        <div className="">
          {works.map((work, index) => (
            <div key={index} className="p-4 rounded-lg hover:bg-zinc-800">
              <h3 className="font-medium text-zinc-200">{work.industry}</h3>
              <p className="text-zinc-400 text-sm">{work.year}</p>
              <p className="text-zinc-300">{work.role}</p>
              {work.comment &&
                <p className="text-zinc-400 text-sm mt-1">{work.comment}</p>
              }
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="px-8 sm:px-12 py-6 md:py-8">
        <h2 className="text-lg md:text-xl font-medium mb-4 flex items-center gap-2 text-zinc-200">
          <GraduationCap size={24} />
          Education
        </h2>

        <div className="">
          {education.map((edu, index) => (
            <div key={index} className="p-4 rounded-lg hover:bg-zinc-800">
              <h3 className="font-medium text-zinc-200">{edu.degree}</h3>
              <p className="text-zinc-400">{edu.institution}</p>
              <p className="text-zinc-400 text-sm">{edu.year}</p>
              {edu.comment &&
                <p className="text-zinc-400 text-sm mt-1">Comment: {edu.comment}</p>
              }
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
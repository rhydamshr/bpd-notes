import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

const benches = [
  { id: "OG", name: "Opening Government" },
  { id: "OO", name: "Opening Opposition" },
  { id: "CG", name: "Closing Government" },
  { id: "CO", name: "Closing Opposition" },
];

function createSpeaker(name) {
  return {
    name,
    notes: "",
    pois: [],
  };
}

export default function BPDAdjudicationApp() {
  const [data, setData] = useState(
    benches.reduce((acc, bench) => {
      acc[bench.id] = [
        createSpeaker("Speaker 1"),
        createSpeaker("Speaker 2"),
      ];
      return acc;
    }, {})
  );

  const updateSpeaker = (benchId, speakerIndex, field, value) => {
    const newData = { ...data };
    newData[benchId][speakerIndex][field] = value;
    setData(newData);
  };

  const addPOI = (benchId, speakerIndex) => {
    const newData = { ...data };
    newData[benchId][speakerIndex].pois.push({
      askedBy: "",
      response: "",
    });
    setData(newData);
  };

  const updatePOI = (benchId, speakerIndex, poiIndex, field, value) => {
    const newData = { ...data };
    newData[benchId][speakerIndex].pois[poiIndex][field] = value;
    setData(newData);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6">BPD Adjudication Notes</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {benches.map((bench) => (
          <motion.div
            key={bench.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="rounded-2xl shadow-lg">
              <CardContent className="p-6 space-y-6">
                <h2 className="text-xl font-semibold">{bench.name}</h2>
                {data[bench.id].map((speaker, speakerIndex) => (
                  <div
                    key={speakerIndex}
                    className="border rounded-2xl p-4 space-y-4 bg-white"
                  >
                    <Input
                      value={speaker.name}
                      onChange={(e) =>
                        updateSpeaker(
                          bench.id,
                          speakerIndex,
                          "name",
                          e.target.value
                        )
                      }
                      placeholder="Speaker Name"
                    />

                    <Textarea
                      value={speaker.notes}
                      onChange={(e) =>
                        updateSpeaker(
                          bench.id,
                          speakerIndex,
                          "notes",
                          e.target.value
                        )
                      }
                      placeholder="Main speech notes..."
                      className="min-h-[100px]"
                    />

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <h3 className="font-medium">POIs</h3>
                        <Button
                          size="sm"
                          onClick={() => addPOI(bench.id, speakerIndex)}
                        >
                          + Add POI
                        </Button>
                      </div>

                      {speaker.pois.map((poi, poiIndex) => (
                        <div
                          key={poiIndex}
                          className="bg-gray-100 p-3 rounded-xl space-y-2"
                        >
                          <Input
                            value={poi.askedBy}
                            onChange={(e) =>
                              updatePOI(
                                bench.id,
                                speakerIndex,
                                poiIndex,
                                "askedBy",
                                e.target.value
                              )
                            }
                            placeholder="Asked by (e.g. OO Speaker 1)"
                          />
                          <Textarea
                            value={poi.response}
                            onChange={(e) =>
                              updatePOI(
                                bench.id,
                                speakerIndex,
                                poiIndex,
                                "response",
                                e.target.value
                              )
                            }
                            placeholder="Response summary"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

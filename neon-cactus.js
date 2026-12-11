// Asset: neon_cactus | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi cyberpunk neon saguaro cactus in a stepped ceramic-slate planter
// Includes fluted ribs, localized neon glass tubing, crown blossom, and modular cyber-signage

export const meta = {
    id: 'neon_cactus',
    name: 'Neon Cactus',
    pack: 'cyberpunk_district',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['neon_glow', 'night_emissive', 'diorama_flora', 'equippable_sockets'],
    sceneTags: ['cactus', 'neon', 'cyberpunk', 'plant', 'synthwave', 'planter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'synth_emerald', options: ['synth_emerald', 'vapor_cyan', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        armCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasHoloRingAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Synth Emerald Saguaro',
            values: { colorway: 'synth_emerald', accentColor: '', trunkHeight: 1.55, armCount: 2, hasHoloRingAndSign: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Desk Sprout',
            values: { colorway: 'vapor_cyan', accentColor: '', trunkHeight: 1.15, armCount: 1, hasHoloRingAndSign: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Overclocked Giant',
            values: { colorway: 'synth_emerald', accentColor: '#FF3B6B', trunkHeight: 2.05, armCount: 3, hasHoloRingAndSign: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Neon Pulse',
            values: { colorway: 'vapor_cyan', accentColor: '#00E5FF', trunkHeight: 1.70, armCount: 2, hasHoloRingAndSign: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Solar Desert Trio',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', trunkHeight: 1.85, armCount: 3, hasHoloRingAndSign: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['cyber_planter_bench', 'neon_street_lantern', 'synth_bonsai_tree', 'holo_vending_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['synth_emerald', 'vapor_cyan', 'solar_amber'], 'synth_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.15, 2.05, 1.55);
    const armCount = clampInt(options.armCount, 1, 3, 2);
    const hasHoloRingAndSign = options.hasHoloRingAndSign !== undefined ? Boolean(options.hasHoloRingAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, armCount, hasHoloRingAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        synth_emerald: {
            skin: '#2B8E64',
            rib: '#3EB47E',
            pot: '#363C4D',
            petal: '#FF4B8B',
            neon: '#00F0B5',
            core: '#FF3B6B'
        },
        vapor_cyan: {
            skin: '#236C8A',
            rib: '#3492B4',
            pot: '#3B3252',
            petal: '#C855FF',
            neon: '#00E5FF',
            core: '#FF5EDB'
        },
        solar_amber: {
            skin: '#3F7D4E',
            rib: '#5BA362',
            pot: '#5C3A2E',
            petal: '#FF7838',
            neon: '#FF9E2C',
            core: '#FFE047'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.synth_emerald;
    const neonHex = resolveHex(accentColor, pal.neon);
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        armCount,
        plinthW: 1.04 * S,
        plinthH: 0.14 * S,
        plinthD: 1.04 * S,
        potH: 0.44 * S,
        rPotBot: 0.30 * S,
        rPotTop: 0.40 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.165 * S,
        rTrunkMid: 0.205 * S,
        rTrunkTop: 0.175 * S,
        rRib: 0.044 * S,
        rNeon: 0.017 * S,
        rArm: 0.115 * S,
        rSpine: 0.011 * S
    });

    const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: '#3A414A', roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_soil_sand', 'stone_mineral', {
        color: '#6E5A49', roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matPebble = makeMat('mat_desert_pebble', 'stone_mineral', {
        color: '#887A6C', roughness: 0.86, metalness: 0.02
    });
    const matPot = makeMat('mat_planter_ceramic', 'secondary_trim', {
        color: pal.pot, roughness: 0.56, metalness: 0.08
    });
    const matCactus = makeMat('mat_cactus_skin', 'primary_surface', {
        color: pal.skin, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matRib = makeMat('mat_cactus_rib', 'organic_skin', {
        color: pal.rib, roughness: 0.48, metalness: 0.04
    });
    const matIron = makeMat('mat_cyber_iron', 'metal_hardware', {
        color: '#2D333C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_brass_studs', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matPetal = makeMat('mat_petal_gloss', 'cloth_accent', {
        color: pal.petal, roughness: 0.36, metalness: 0.05
    });
    const matNeon = makeMat('mat_neon_tube', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.08,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.65,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matFlowerCore = makeMat('mat_flower_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.55,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerMaterialEffect(matNeon, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });
    registerMaterialEffect(matFlowerCore, { pulseHz: 0.65, pulseAmpRange: [0.90, 1.12] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.synth_emerald;
        const nHex = rHex(applied.accentColor, p.neon);
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_cactus_skin) matByName.mat_cactus_skin.color.set(p.skin);
        if (matByName.mat_cactus_rib) matByName.mat_cactus_rib.color.set(p.rib);
        if (matByName.mat_planter_ceramic) matByName.mat_planter_ceramic.color.set(p.pot);
        if (matByName.mat_petal_gloss) matByName.mat_petal_gloss.color.set(p.petal);
        if (matByName.mat_neon_tube) {
            matByName.mat_neon_tube.color.set(nHex);
            setDayEmissive(matByName.mat_neon_tube, nHex, 0.65);
            setNightEmissive(matByName.mat_neon_tube, nHex, 1.85);
        }
        if (matByName.mat_flower_core) {
            matByName.mat_flower_core.color.set(cHex);
            setDayEmissive(matByName.mat_flower_core, cHex, 0.55);
            setNightEmissive(matByName.mat_flower_core, cHex, 1.65);
        }
    });

    // 1. Cyber-Slate Base Plinth & Corner Bumpers
    const plinth = markNamedPart(makeMesh(
        'cactus_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, 2.45, 0.94)),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.07 * S, 0.16 * S, 0.02 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
            foot.position.set(sx * (L.plinthW * 0.43), 0.035 * S, sz * (L.plinthD * 0.43));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Stepped Ceramic Planter Pot & Desert Gravel Mound
    const potBaseY = L.plinthH - 0.015 * S;
    const potPts = [
        [0, 0],
        [L.rPotBot * 0.92, 0],
        [L.rPotBot, 0.03 * S],
        [L.rPotBot * 1.05, 0.07 * S],
        [L.rPotTop * 0.94, L.potH * 0.76],
        [L.rPotTop * 1.05, L.potH * 0.80],
        [L.rPotTop * 1.06, L.potH * 0.96],
        [L.rPotTop * 0.96, L.potH],
        [L.rPotTop * 0.84, L.potH],
        [L.rPotTop * 0.82, L.potH * 0.82],
        [0, L.potH * 0.82]
    ];
    const potMesh = markNamedPart(makeMesh('cactus_planter_pot', makeLatheProfile(potPts, lodSeg(16, 12)), matPot));
    potMesh.position.set(0, potBaseY, 0);
    animGroup.add(potMesh);

    const potTrimPts = [
        [0, 0],
        [L.rPotTop * 1.09, 0],
        [L.rPotTop * 1.09, 0.045 * S],
        [0, 0.045 * S]
    ];
    const potBand = makeMesh('planter_cyber_band', makeLatheProfile(potTrimPts, lodSeg(16, 12)), matIron);
    potBand.position.set(0, potBaseY + L.potH * 0.36, 0);
    animGroup.add(potBand);

    const soilTopY = potBaseY + L.potH * 0.88;
    const soilMound = makeMesh(
        'cactus_soil_mound',
        makeSmoothBlob(L.rPotTop * 0.86, { wSeg: 12, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0 }),
        matSoil
    );
    soilMound.position.set(0, soilTopY - 0.02 * S, 0);
    animGroup.add(soilMound);

    const pebbleGeo = makeFaceted(makeSmoothBlob(0.052 * S, { wSeg: 7, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.95 }));
    const pebbleCoords = [
        [0.21 * S, 0.14 * S],
        [-0.22 * S, 0.11 * S],
        [0.14 * S, -0.20 * S],
        [-0.17 * S, -0.18 * S]
    ];
    for (const [idx, [px, pz]] of pebbleCoords.entries()) {
        const peb = makeMesh(`soil_pebble_${idx + 1}`, pebbleGeo, matPebble);
        peb.position.set(px, soilTopY + 0.015 * S, pz);
        peb.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 3. Sculpted Fluted Saguaro Trunk
    const trunkBaseY = soilTopY - 0.05 * S;
    const evalTrunkR = (t) => {
        if (t <= 0.15) return L.rTrunkBase + (L.rTrunkMid - L.rTrunkBase) * (t / 0.15);
        if (t <= 0.82) return L.rTrunkMid - (L.rTrunkMid - L.rTrunkTop) * ((t - 0.15) / 0.67);
        const u = (t - 0.82) / 0.18;
        return L.rTrunkTop * Math.sqrt(Math.max(0.0, 1 - u * u));
    };

    const trunkPts = [[0, 0]];
    const trunkSteps = 14;
    for (let i = 0; i <= trunkSteps; i++) {
        const t = i / trunkSteps;
        const r = Math.max(0.001, evalTrunkR(t));
        trunkPts.push([r, t * L.trunkH]);
    }
    trunkPts.push([0, L.trunkH]);
    const trunkMesh = markNamedPart(makeMesh('cactus_trunk_main', makeLatheProfile(trunkPts, lodSeg(18, 12)), matCactus));
    trunkMesh.position.set(0, trunkBaseY, 0);
    animGroup.add(trunkMesh);

    // 6 Vertical Sculpted Ribs + 3 Alternating Neon Glass Tubes
    const ribCount = 6;
    const spineGeo = makeLatheProfile([[0, 0], [L.rSpine, 0], [L.rSpine * 0.35, 0.032 * S], [0, 0.038 * S]], 6);
    for (let rIdx = 0; rIdx < ribCount; rIdx++) {
        const ang = (rIdx / ribCount) * Math.PI * 2 + Math.PI / 6;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);

        const ribCurve = [];
        const ribRadii = [];
        for (let k = 0; k <= 8; k++) {
            const t = 0.04 + (k / 8) * 0.88;
            const rad = evalTrunkR(t) * 0.92;
            ribCurve.push([ca * rad, trunkBaseY + t * L.trunkH, sa * rad]);
            const bulge = Math.sin((k / 8) * Math.PI);
            ribRadii.push(L.rRib * (0.55 + 0.55 * bulge));
        }
        const ribMesh = makeMesh(`cactus_rib_${rIdx + 1}`, makeTaperedTube(ribCurve, ribRadii, 12, 8), matRib);
        animGroup.add(ribMesh);

        if (rIdx % 2 === 0) {
            const neonCurve = [];
            for (let k = 0; k <= 9; k++) {
                const t = 0.09 + (k / 9) * 0.78;
                const rad = evalTrunkR(t) + L.rRib * 0.62;
                neonCurve.push([ca * rad, trunkBaseY + t * L.trunkH, sa * rad]);
            }
            const neonTube = markNamedPart(makeMesh(
                `trunk_neon_tube_${rIdx / 2 + 1}`,
                makeTaperedTube(neonCurve, L.rNeon, 14, 8),
                matNeon,
                false
            ));
            animGroup.add(neonTube);

            for (const st of [0.16, 0.50, 0.80]) {
                const rInner = evalTrunkR(st) * 0.85;
                const rOuter = evalTrunkR(st) + L.rRib * 0.62;
                const sy = trunkBaseY + st * L.trunkH;
                makeStrutBetween(
                    `neon_standoff_${rIdx}_${Math.round(st * 100)}`,
                    [ca * rInner, sy, sa * rInner],
                    [ca * rOuter, sy, sa * rOuter],
                    0.014 * S,
                    matIron,
                    { parent: animGroup, embed: 0.01 * S }
                );
            }
        } else {
            for (const st of [0.24, 0.44, 0.64, 0.80]) {
                const rad = evalTrunkR(st) + L.rRib * 0.34;
                const sy = trunkBaseY + st * L.trunkH;
                const spine = makeMesh(`trunk_spine_${rIdx}_${Math.round(st * 100)}`, spineGeo, matBrass, false);
                spine.position.set(ca * rad, sy, sa * rad);
                spine.lookAt(ca * (rad + 1), sy + 0.12 * S, sa * (rad + 1));
                spine.rotateX(Math.PI * 0.5);
                animGroup.add(spine);
            }
        }
    }

    // 4. Modular Curved Saguaro Arms (armCount: 1..3)
    const armConfigs = [
        { tag: 'l', azDeg: 14, yFrac: 0.42, reach: 0.40 * S, rise: 0.50 * S, rScale: 1.0 },
        { tag: 'r', azDeg: 188, yFrac: 0.56, reach: 0.36 * S, rise: 0.42 * S, rScale: 0.90 },
        { tag: 'b', azDeg: -102, yFrac: 0.48, reach: 0.34 * S, rise: 0.45 * S, rScale: 0.86 }
    ];

    const activeArms = armConfigs.slice(0, L.armCount);
    for (const cfg of activeArms) {
        const az = (cfg.azDeg * Math.PI) / 180;
        const dx = Math.cos(az);
        const dz = Math.sin(az);
        const y0 = trunkBaseY + L.trunkH * cfg.yFrac;
        const rA = L.rArm * cfg.rScale;
        const rStart = evalTrunkR(cfg.yFrac) - 0.05 * S;

        const armPts = [
            [dx * rStart, y0, dz * rStart],
            [dx * (rStart + cfg.reach * 0.55), y0 - 0.02 * S, dz * (rStart + cfg.reach * 0.55)],
            [dx * (rStart + cfg.reach * 0.96), y0 + cfg.rise * 0.18, dz * (rStart + cfg.reach * 0.96)],
            [dx * (rStart + cfg.reach), y0 + cfg.rise * 0.62, dz * (rStart + cfg.reach)],
            [dx * (rStart + cfg.reach * 0.98), y0 + cfg.rise, dz * (rStart + cfg.reach * 0.98)]
        ];
        const armRadii = [rA * 0.82, rA * 0.94, rA * 1.02, rA * 0.96, rA * 0.72];
        const armMesh = markNamedPart(makeMesh(
            `cactus_arm_${cfg.tag}`,
            makeTaperedTube(armPts, armRadii, 16, lodSeg(12, 8)),
            matCactus
        ));
        animGroup.add(armMesh);

        const tipPt = armPts[armPts.length - 1];
        const tipCap = makeMesh(
            `cactus_arm_cap_${cfg.tag}`,
            makeSmoothBlob(rA * 0.76, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.0 }),
            matCactus
        );
        tipCap.position.set(tipPt[0], tipPt[1] + rA * 0.14, tipPt[2]);
        animGroup.add(tipCap);

        const collarPt = armPts[2];
        const armCollar = makeMesh(
            `arm_cyber_collar_${cfg.tag}`,
            makeLatheProfile([[0, 0], [rA * 1.16, 0], [rA * 1.16, 0.055 * S], [0, 0.055 * S]], 12),
            matIron
        );
        armCollar.position.set(collarPt[0], collarPt[1] + 0.06 * S, collarPt[2]);
        animGroup.add(armCollar);

        const armNeonPts = [
            [dx * (rStart + cfg.reach * 0.62), y0 - 0.01 * S, dz * (rStart + cfg.reach * 0.62)],
            [dx * (rStart + cfg.reach + rA * 1.18), y0 + cfg.rise * 0.18, dz * (rStart + cfg.reach + rA * 1.18)],
            [dx * (rStart + cfg.reach + rA * 1.15), y0 + cfg.rise * 0.65, dz * (rStart + cfg.reach + rA * 1.15)],
            [dx * (rStart + cfg.reach + rA * 0.85), y0 + cfg.rise * 0.96, dz * (rStart + cfg.reach + rA * 0.85)]
        ];
        const armNeon = makeMesh(
            `arm_neon_tube_${cfg.tag}`,
            makeTaperedTube(armNeonPts, L.rNeon * 0.88, 12, 8),
            matNeon,
            false
        );
        animGroup.add(armNeon);

        const budCore = makeMesh(
            `arm_bud_core_${cfg.tag}`,
            makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06 }),
            matFlowerCore,
            false
        );
        budCore.position.set(tipPt[0], tipPt[1] + rA * 0.86, tipPt[2]);
        animGroup.add(budCore);
    }

    // 5. Crown Neon Blossom (Top-Down Focal Anchor)
    const crownTopY = trunkBaseY + L.trunkH;
    const flowerCore = markNamedPart(makeMesh(
        'cactus_flower_core',
        makeSmoothBlob(0.065 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0 }),
        matFlowerCore,
        false
    ));
    flowerCore.position.set(0, crownTopY + 0.035 * S, 0);
    animGroup.add(flowerCore);

    const petalGeo = makeSmoothBlob(0.072 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.68, scaleY: 0.34, scaleZ: 1.32 });
    for (let pIdx = 0; pIdx < 6; pIdx++) {
        const pAng = (pIdx / 6) * Math.PI * 2;
        const petal = makeMesh(`cactus_flower_petal_${pIdx + 1}`, petalGeo, matPetal);
        petal.position.set(Math.sin(pAng) * 0.088 * S, crownTopY + 0.025 * S, Math.cos(pAng) * 0.088 * S);
        petal.rotation.set(-0.28, pAng, 0);
        animGroup.add(petal);
    }
    petalGeo.dispose();
    spineGeo.dispose();

    // 6. Optional Cyberpunk Holo-Ring, Rear Power Junction & Front Neon Plaque
    if (hasHoloRingAndSign) {
        const ringY = trunkBaseY + L.trunkH * 0.82;
        const rHalo = L.rTrunkTop + 0.14 * S;
        const ringPts = [];
        for (let k = 0; k < 20; k++) {
            const a = (k / 20) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rHalo, ringY, Math.sin(a) * rHalo]);
        }
        const haloFrame = markNamedPart(makeMesh(
            'cactus_halo_frame',
            makeTaperedTube(ringPts, 0.022 * S, 24, 8, { closed: true }),
            matIron
        ));
        animGroup.add(haloFrame);

        const haloNeonPts = ringPts.map(([x, y, z]) => [x * 1.06, y, z * 1.06]);
        const haloNeon = makeMesh(
            'cactus_halo_neon',
            makeTaperedTube(haloNeonPts, 0.012 * S, 24, 8, { closed: true }),
            matNeon,
            false
        );
        animGroup.add(haloNeon);

        for (let sIdx = 0; sIdx < 3; sIdx++) {
            const sa = (sIdx / 3) * Math.PI * 2 + Math.PI / 6;
            const rIn = evalTrunkR(0.82) * 0.85;
            makeStrutBetween(
                `halo_strut_${sIdx + 1}`,
                [Math.cos(sa) * rIn, ringY, Math.sin(sa) * rIn],
                [Math.cos(sa) * rHalo, ringY, Math.sin(sa) * rHalo],
                0.015 * S,
                matBrass,
                { parent: animGroup, embed: 0.012 * S }
            );
        }

        // Rear-left Power Junction Box & Braided Cable (Back-3/4 storytelling)
        const jBox = markNamedPart(makeMesh(
            'cactus_junction_box',
            makeRecessedPanel(0.20 * S, 0.22 * S, 0.10 * S, 0.024 * S, 0.03 * S, 0.01 * S, { upAxis: '-z' }),
            matIron
        ));
        jBox.position.set(-0.22 * S, potBaseY + L.potH * 0.48, -(L.rPotTop * 0.96));
        animGroup.add(jBox);

        const cablePts = [
            [-0.22 * S, potBaseY + L.potH * 0.54, -(L.rPotTop * 0.98)],
            [-0.26 * S, potBaseY + L.potH * 0.82, -(L.rPotTop * 0.86)],
            [-0.14 * S, trunkBaseY + L.trunkH * 0.14, -(L.rTrunkBase * 0.92)]
        ];
        const cable = makeMesh('power_conduit_cable', makeTaperedTube(cablePts, 0.018 * S, 10, 8), matBrass);
        animGroup.add(cable);

        // Front-right Cyber Neon Plaque (clamped strictly inside plinth bounds)
        const signX = 0.28 * S;
        const signZ = L.plinthD * 0.34;
        const signY = L.plinthH + 0.18 * S;
        const signFrame = markNamedPart(makeMesh(
            'cactus_neon_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.045 * S, 0.012 * S, 2, 2.5)),
            matIron
        ));
        signFrame.position.set(signX, signY, signZ);
        animGroup.add(signFrame);

        for (const dx of [-0.09 * S, 0.09 * S]) {
            makeStrutBetween(
                `sign_post_${dx > 0 ? 'l' : 'r'}`,
                [signX + dx, L.plinthH - 0.01 * S, signZ],
                [signX + dx, signY - 0.08 * S, signZ],
                0.015 * S,
                matIron,
                { parent: animGroup, embed: 0.015 * S }
            );
        }

        const signDecalMat = makeCanvasDecal('mat_cactus_sign_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
                bgColor: '#121724',
                primaryColor: neonHex,
                accentColor: coreHex
            });
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 74px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('NEON-01', w * 0.5, h * 0.52, w * 0.82);
        }, {
            width: 512,
            height: 320,
            roughness: 0.22,
            metalness: 0.10,
            dayEmissive: neonHex,
            dayEmissiveIntensity: 0.35,
            nightEmissive: neonHex,
            nightEmissiveIntensity: 1.35,
            nightUseAccent: true
        });
        mountSurfaceDecal('cactus_sign_face', signFrame, signDecalMat, [0.27 * S, 0.16 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, crownTopY + 0.08 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_emitter', animGroup, [0, crownTopY + 0.04 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail']
    });

    addAutoCollider([plinth, potMesh], { name: 'col_cactus_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([trunkMesh], { name: 'col_cactus_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
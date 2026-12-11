// Asset: volcanic_obsidian_statue | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'volcanic_obsidian_statue',
    name: 'Volcanic Obsidian Guardian Statue',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_shrine', 'night_beacon', 'offering_altar'],
    sceneTags: ['volcanic', 'statue', 'lava', 'obsidian', 'shrine', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ash_ember', 'caldera_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        statueHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBraziersAndRelic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Magma Idol', values: { colorway: 'obsidian_magma', accentColor: '', statueHeight: 1.0, hasBraziersAndRelic: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Ash Shrine', values: { colorway: 'ash_ember', accentColor: '', statueHeight: 0.85, hasBraziersAndRelic: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Caldera Titan', values: { colorway: 'obsidian_magma', accentColor: '', statueHeight: 1.2, hasBraziersAndRelic: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Magma Awakening', values: { colorway: 'caldera_jade', accentColor: '#00E5FF', statueHeight: 1.05, hasBraziersAndRelic: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Monolith', values: { colorway: 'ash_ember', accentColor: '#FF9E2C', statueHeight: 1.1, hasBraziersAndRelic: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_lava_altar', 'volcanic_basalt_archway', 'volcanic_magma_brazier', 'volcanic_obsidian_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeImplicitBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ash_ember', 'caldera_jade'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const statueHeight = clamp(options.statueHeight, 0.85, 1.2, 1.0);
    const hasBraziersAndRelic = options.hasBraziersAndRelic !== undefined ? Boolean(options.hasBraziersAndRelic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, statueHeight, hasBraziersAndRelic, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: { basalt: '#2C3039', ash: '#4A505C', obsidian: '#1E2129', bronze: '#C88A3B', glow: '#FF5A1F' },
        ash_ember: { basalt: '#565A63', ash: '#747984', obsidian: '#323640', bronze: '#B87344', glow: '#FF9E2C' },
        caldera_jade: { basalt: '#253538', ash: '#3B5155', obsidian: '#192326', bronze: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = statueHeight;
    const L = strictLayout({
        S,
        H,
        plinthW: 3.25 * S,
        plinthH: 0.30 * S,
        plinthD: 3.05 * S,
        tier2W: 2.38 * S,
        tier2H: 0.44 * S,
        tier2D: 2.18 * S,
        lowerW: 1.38 * S,
        lowerH: 1.02 * S * H,
        lowerD: 1.12 * S,
        torsoW: 1.56 * S,
        torsoH: 1.22 * S * H,
        torsoD: 1.08 * S,
        headW: 0.94 * S,
        headH: 0.86 * S * H,
        headD: 0.88 * S,
        rBrazierTop: 0.28 * S,
        rStaff: 0.065 * S
    });

    const matBasalt = makeMat('mat_volc_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matAsh = makeMat('mat_volc_ash', 'stone_mineral', {
        color: pal.ash, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_volc_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.32, metalness: 0.16, surfaceFinish: 'satin'
    });
    const matBronze = makeMat('mat_volc_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMagma = makeMat('mat_volc_magma', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_volc_basalt) matByName.mat_volc_basalt.color.set(p.basalt);
        if (matByName.mat_volc_ash) matByName.mat_volc_ash.color.set(p.ash);
        if (matByName.mat_volc_obsidian) matByName.mat_volc_obsidian.color.set(p.obsidian);
        if (matByName.mat_volc_bronze) matByName.mat_volc_bronze.color.set(p.bronze);
        if (matByName.mat_volc_magma) {
            matByName.mat_volc_magma.color.set(g);
            setDayEmissive(matByName.mat_volc_magma, g, 0.55);
            setNightEmissive(matByName.mat_volc_magma, g, 1.65);
        }
    });

    // --- 1. Stepped Volcanic Plinth & Magma Channels ---
    const plinthBase = markNamedPart(makeMesh(
        'statue_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35, 0.96)),
        matBasalt
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const tier2BaseY = L.plinthH - 0.02 * S;
    const plinthTier2 = markNamedPart(makeMesh(
        'statue_plinth_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.08 * S, 2, 2.4, 0.92)),
        matAsh
    ));
    plinthTier2.position.set(0, tier2BaseY + L.tier2H * 0.5, 0);
    animGroup.add(plinthTier2);

    const tier2TopY = tier2BaseY + L.tier2H;
    const altarTrim = makeMesh(
        'statue_altar_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W * 0.94 + 0.14 * S, 0.10 * S, L.tier2D * 0.94 + 0.14 * S, 0.03 * S, 2, 2.5)),
        matBronze
    );
    altarTrim.position.set(0, tier2TopY - 0.02 * S, 0);
    animGroup.add(altarTrim);

    // Front stepped stairs (non-overlapping widths, zero coplanar faces)
    const step1 = makeMesh('statue_front_step_low', makeRoundedBox(1.48 * S, 0.18 * S, 0.42 * S, 0.04 * S, 2, 2.45), matAsh);
    step1.position.set(0, 0.09 * S, L.plinthD * 0.5 + 0.16 * S);
    const step2 = makeMesh('statue_front_step_high', makeRoundedBox(1.22 * S, 0.22 * S, 0.36 * S, 0.04 * S, 2, 2.45), matBasalt);
    step2.position.set(0, L.plinthH + 0.09 * S, L.tier2D * 0.5 + 0.14 * S);
    animGroup.add(step1, step2);

    // Recessed magma trench inlays along plinth sides
    const trenchFrameGeo = makeRoundedBox(0.24 * S, 0.07 * S, L.plinthD * 0.72, 0.02 * S, 1, 2.5);
    const trenchGlowGeo = makeRoundedBox(0.11 * S, 0.04 * S, L.plinthD * 0.66, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tx = sx * (L.plinthW * 0.42);
        const tf = makeMesh(`plinth_lava_channel_${sx > 0 ? 'l' : 'r'}`, trenchFrameGeo, matObsidian);
        tf.position.set(tx, L.plinthH + 0.015 * S, 0);
        const tg = makeMesh(`plinth_lava_vein_${sx > 0 ? 'l' : 'r'}`, trenchGlowGeo, matMagma, false);
        tg.position.set(tx, L.plinthH + 0.042 * S, 0);
        animGroup.add(tf, tg);
    }
    trenchFrameGeo.dispose();
    trenchGlowGeo.dispose();

    // 512px Carved Volcanic Rune Plaque mounted on tier 2 front face
    const runePlaqueMat = makeCanvasDecal('mat_volc_rune_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.obsidian, primaryColor: pal.bronze, accentColor: glowHex
        });
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('statue_rune_plaque', plinthTier2, runePlaqueMat, [0.92 * S, 0.30 * S], {
        face: '+z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.014 * S, parent: animGroup
    });

    // --- 2. Lower Monolith Skirt, Apron & Rear Buttress ---
    const lowerBaseY = tier2TopY + 0.02 * S;
    const lowerMonolith = markNamedPart(makeMesh(
        'statue_lower_monolith',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW, L.lowerH, L.lowerD, 0.09 * S, 2, 2.35, 0.84)),
        matBasalt
    ));
    lowerMonolith.position.set(0, lowerBaseY + L.lowerH * 0.5, -0.04 * S);
    animGroup.add(lowerMonolith);

    // Carved front apron panel (proud of tapered lower monolith)
    const apronPanel = makeMesh(
        'statue_front_apron',
        makeRecessedPanel(0.68 * S, L.lowerH * 0.78, 0.16 * S, 0.09 * S, 0.08 * S, 0.02 * S),
        matAsh
    );
    apronPanel.position.set(0, lowerBaseY + L.lowerH * 0.46, -0.04 * S + L.lowerD * 0.48);
    animGroup.add(apronPanel);

    const apronGlow = makeMesh(
        'statue_apron_fissure',
        makeRoundedBox(0.10 * S, L.lowerH * 0.56, 0.06 * S, 0.02 * S, 1, 2.5),
        matMagma, false
    );
    apronGlow.position.set(0, lowerBaseY + L.lowerH * 0.46, -0.04 * S + L.lowerD * 0.50);
    animGroup.add(apronGlow);

    // Rear stepped buttress (gives strong back_34 silhouette)
    const rearButtress = makeMesh(
        'statue_rear_buttress',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, L.lowerH * 0.88, 0.42 * S, 0.06 * S, 2, 2.4, 0.72)),
        matAsh
    );
    rearButtress.position.set(0, lowerBaseY + L.lowerH * 0.42, -0.04 * S - L.lowerD * 0.52);
    animGroup.add(rearButtress);

    // Waist bronze belt & buckle
    const waistY = lowerBaseY + L.lowerH - 0.04 * S;
    const waistBelt = markNamedPart(makeMesh(
        'statue_waist_belt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW * 0.90, 0.24 * S, L.lowerD * 0.92, 0.05 * S, 2, 2.5)),
        matBronze
    ));
    waistBelt.position.set(0, waistY, -0.04 * S);
    animGroup.add(waistBelt);

    const beltBuckle = makeMesh(
        'statue_belt_buckle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.16 * S, 0.04 * S, 2, 2.45)),
        matObsidian
    );
    beltBuckle.position.set(0, waistY, -0.04 * S + L.lowerD * 0.48);
    animGroup.add(beltBuckle);

    // --- 3. Heroic Broad Torso, Recessed Magma Heart & Back Vent ---
    const torsoBaseY = waistY + 0.08 * S;
    const torsoMesh = markNamedPart(makeMesh(
        'statue_hero_torso',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.82, L.torsoH, L.torsoD * 0.86, 0.11 * S, 2, 2.35, 1.18)),
        matBasalt
    ));
    torsoMesh.position.set(0, torsoBaseY + L.torsoH * 0.5, -0.04 * S);
    animGroup.add(torsoMesh);

    // Chest armor plates (left & right layered pec reliefs)
    const chestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.46 * S, 0.20 * S, 0.05 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        const cp = makeMesh(`statue_chest_plate_${sx > 0 ? 'l' : 'r'}`, chestPlateGeo, matAsh);
        cp.position.set(sx * 0.36 * S, torsoBaseY + L.torsoH * 0.66, -0.04 * S + L.torsoD * 0.46);
        cp.rotation.y = sx * -0.14;
        animGroup.add(cp);
    }
    chestPlateGeo.dispose();

    // Recessed chest furnace housing + glowing faceted magma heart
    const heartY = torsoBaseY + L.torsoH * 0.54;
    const heartZ = -0.04 * S + L.torsoD * 0.50;
    const heartHousing = markNamedPart(makeMesh(
        'statue_chest_furnace',
        makeRecessedPanel(0.46 * S, 0.50 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.02 * S),
        matBronze
    ));
    heartHousing.position.set(0, heartY, heartZ);
    animGroup.add(heartHousing);

    const heartGeo = makeFaceted(new THREE.OctahedronGeometry(0.16 * S, 0));
    const heartCore = markNamedPart(makeMesh('statue_magma_heart', heartGeo, matMagma, false));
    heartCore.scale.set(0.92, 1.25, 0.72);
    heartCore.position.set(0, heartY, heartZ + 0.04 * S);
    animGroup.add(heartCore);
    heartGeo.dispose();

    // Back magma vent & ascending dorsal volcanic spine plates (back_34 + top_down polish)
    const backVent = makeMesh(
        'statue_back_vent',
        makeRecessedPanel(0.62 * S, 0.70 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.02 * S, { upAxis: '-z' }),
        matBronze
    );
    backVent.position.set(0, torsoBaseY + L.torsoH * 0.54, -0.04 * S - L.torsoD * 0.48);
    animGroup.add(backVent);

    const backVentCore = makeMesh(
        'statue_back_vent_glow',
        makeRoundedBox(0.38 * S, 0.48 * S, 0.06 * S, 0.02 * S, 1, 2.5),
        matMagma, false
    );
    backVentCore.position.set(0, torsoBaseY + L.torsoH * 0.54, -0.04 * S - L.torsoD * 0.51);
    animGroup.add(backVentCore);

    const spineFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.08 * S, 0], [0.22 * S, 0.10 * S], [0.14 * S, 0.28 * S], [-0.08 * S, 0.20 * S]
    ], 0.16 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    for (let si = 0; si < 3; si++) {
        const fin = makeMesh(`statue_dorsal_fin_${si + 1}`, spineFinGeo, matObsidian);
        fin.position.set(0, torsoBaseY + L.torsoH * (0.24 + si * 0.28), -0.04 * S - L.torsoD * 0.52);
        fin.rotation.y = Math.PI;
        animGroup.add(fin);
    }
    spineFinGeo.dispose();

    // --- 4. Armored Shoulders & Asymmetric Guardian Arms ---
    const shoulderY = torsoBaseY + L.torsoH * 0.80;
    const pauldronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.52 * S, 0.68 * S, 0.09 * S, 2, 2.35, 0.84));
    const pauldronTrimGeo = makeRoundedBox(0.68 * S, 0.11 * S, 0.74 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const px = sx * (L.torsoW * 0.52);
        const pauldron = markNamedPart(makeMesh(`statue_pauldron_${sx > 0 ? 'l' : 'r'}`, pauldronGeo, matAsh));
        pauldron.position.set(px, shoulderY, -0.04 * S);
        pauldron.rotation.z = sx * -0.18;
        const pTrim = makeMesh(`statue_pauldron_trim_${sx > 0 ? 'l' : 'r'}`, pauldronTrimGeo, matBronze);
        pTrim.position.set(px + sx * 0.03 * S, shoulderY - 0.16 * S, -0.04 * S);
        pTrim.rotation.z = sx * -0.18;
        animGroup.add(pauldron, pTrim);
    }
    pauldronGeo.dispose();
    pauldronTrimGeo.dispose();

    // Left arm (+X): Resting down onto a carved obsidian guardian shield on the plinth
    const armUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.68 * S, 0.40 * S, 0.07 * S, 2, 2.4));
    const forearmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.62 * S, 0.44 * S, 0.07 * S, 2, 2.4, 0.90));
    const fistGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.30 * S, 0.36 * S, 0.06 * S, 2, 2.35));

    const armL = makeMesh('statue_upper_arm_l', armUpperGeo, matBasalt);
    armL.position.set(L.torsoW * 0.56, shoulderY - 0.44 * S, 0.02 * S);
    armL.rotation.set(-0.18, 0, 0.10);
    const forearmL = makeMesh('statue_forearm_l', forearmGeo, matAsh);
    forearmL.position.set(L.torsoW * 0.58, shoulderY - 0.96 * S, 0.22 * S);
    forearmL.rotation.set(-0.42, 0, -0.06);
    const fistL = makeMesh('statue_fist_l', fistGeo, matObsidian);
    fistL.position.set(L.torsoW * 0.54, shoulderY - 1.24 * S, 0.42 * S);
    animGroup.add(armL, forearmL, fistL);

    // Carved Left-Side Volcanic Ward Shield (grounded on tier 2 plinth, bridged to fistL)
    const shieldH = Math.max(0.85 * S, (shoulderY - 1.18 * S) - tier2TopY + 0.14 * S);
    const wardShield = markNamedPart(makeMesh(
        'statue_ward_shield',
        bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, shieldH, 0.20 * S, 0.05 * S, 2, 2.4, 0.86)),
        matObsidian
    ));
    wardShield.position.set(L.torsoW * 0.54, tier2TopY + shieldH * 0.5 - 0.02 * S, 0.46 * S);
    wardShield.rotation.y = 0.22;
    const shieldBoss = makeMesh('statue_shield_boss', makeRoundedBox(0.24 * S, 0.34 * S, 0.10 * S, 0.03 * S, 1, 2.5), matBronze);
    shieldBoss.position.set(L.torsoW * 0.54 + 0.03 * S, tier2TopY + shieldH * 0.54, 0.56 * S);
    shieldBoss.rotation.y = 0.22;
    animGroup.add(wardShield, shieldBoss);

    // Right arm (-X): Raised forward to grip the volcanic staff (or clenched forward when bare)
    const armR = makeMesh('statue_upper_arm_r', armUpperGeo, matBasalt);
    armR.position.set(-L.torsoW * 0.56, shoulderY - 0.40 * S, 0.08 * S);
    armR.rotation.set(-0.32, 0, -0.12);
    const forearmR = makeMesh('statue_forearm_r', forearmGeo, matAsh);
    forearmR.position.set(-L.torsoW * 0.58, shoulderY - 0.78 * S, 0.38 * S);
    forearmR.rotation.set(-0.88, 0, 0.08);
    const fistRPos = [-L.torsoW * 0.56, shoulderY - 0.90 * S, 0.64 * S];
    const fistR = makeMesh('statue_fist_r', fistGeo, matObsidian);
    fistR.position.set(fistRPos[0], fistRPos[1], fistRPos[2]);
    animGroup.add(armR, forearmR, fistR);

    armUpperGeo.dispose();
    forearmGeo.dispose();
    fistGeo.dispose();

    // --- 5. Idol Head, Glowing Eyes, Obsidian Horns & Crown Crest ---
    const neckY = torsoBaseY + L.torsoH - 0.04 * S;
    const neckCollar = makeMesh(
        'statue_neck_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.24 * S, 0.78 * S, 0.06 * S, 2, 2.45)),
        matBronze
    );
    neckCollar.position.set(0, neckY + 0.08 * S, -0.02 * S);
    animGroup.add(neckCollar);

    const headCenterY = neckY + 0.16 * S + L.headH * 0.5;
    const headMesh = markNamedPart(makeMesh(
        'statue_idol_head',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.10 * S, 2, 2.35, 0.92)),
        matBasalt
    ));
    headMesh.position.set(0, headCenterY, 0);
    animGroup.add(headMesh);

    const browRidge = makeMesh(
        'statue_brow_ridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.10 * S, 0.19 * S, 0.24 * S, 0.04 * S, 2, 2.45)),
        matAsh
    );
    browRidge.position.set(0, headCenterY + L.headH * 0.20, L.headD * 0.44);
    browRidge.rotation.x = 0.12;
    animGroup.add(browRidge);

    const jawGuard = makeMesh(
        'statue_jaw_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.78, 0.24 * S, 0.26 * S, 0.05 * S, 2, 2.45, 0.88)),
        matObsidian
    );
    jawGuard.position.set(0, headCenterY - L.headH * 0.28, L.headD * 0.42);
    animGroup.add(jawGuard);

    const noseBridge = makeMesh(
        'statue_nose_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, 0.16 * S, 0.03 * S, 1, 2.5, 0.80)),
        matAsh
    );
    noseBridge.position.set(0, headCenterY - 0.02 * S, L.headD * 0.48);
    animGroup.add(noseBridge);

    // Glowing magma eyes
    const eyeSocketGeo = makeRoundedBox(0.24 * S, 0.13 * S, 0.10 * S, 0.025 * S, 1, 2.5);
    const eyeGlowGeo = makeRoundedBox(0.17 * S, 0.075 * S, 0.06 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const ex = sx * 0.23 * S;
        const ey = headCenterY + L.headH * 0.04;
        const sock = makeMesh(`statue_eye_socket_${sx > 0 ? 'l' : 'r'}`, eyeSocketGeo, matObsidian);
        sock.position.set(ex, ey, L.headD * 0.45);
        sock.rotation.z = sx * -0.12;
        const eye = makeMesh(`statue_eye_glow_${sx > 0 ? 'l' : 'r'}`, eyeGlowGeo, matMagma, false);
        eye.position.set(ex, ey, L.headD * 0.49);
        eye.rotation.z = sx * -0.12;
        animGroup.add(sock, eye);
    }
    eyeSocketGeo.dispose();
    eyeGlowGeo.dispose();

    // Bronze crown circlet, sweeping obsidian horns & central volcanic crest
    const crownBaseY = headCenterY + L.headH * 0.42;
    const crownRing = markNamedPart(makeMesh(
        'statue_crown_circlet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.12 * S, 0.16 * S, L.headD + 0.10 * S, 0.04 * S, 2, 2.5)),
        matBronze
    ));
    crownRing.position.set(0, crownBaseY, 0);
    animGroup.add(crownRing);

    for (const sx of [-1, 1]) {
        const hornPts = [
            [sx * (L.headW * 0.42), crownBaseY - 0.02 * S, -0.02 * S],
            [sx * (L.headW * 0.72), crownBaseY + 0.20 * S, -0.04 * S],
            [sx * (L.headW * 0.86), crownBaseY + 0.56 * S, 0.04 * S],
            [sx * (L.headW * 0.68), crownBaseY + 0.90 * S * H, 0.14 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.13 * S, 0.105 * S, 0.07 * S, 0.025 * S], 12, 8);
        const horn = markNamedPart(makeMesh(`statue_crown_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matObsidian));
        animGroup.add(horn);
        hornGeo.dispose();
    }

    const crestH = 0.72 * S * H;
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.22 * S, 0], [0.22 * S, 0], [0.15 * S, crestH * 0.65], [0, crestH], [-0.15 * S, crestH * 0.65]
    ], 0.16 * S, 0.025 * S, { cornerRadius: 0.025 * S }));
    const crownCrest = markNamedPart(makeMesh('statue_crown_crest', crestGeo, matObsidian));
    crownCrest.position.set(0, crownBaseY + 0.04 * S, 0.02 * S);
    animGroup.add(crownCrest);
    crestGeo.dispose();

    const crestGem = makeMesh('statue_crest_gem', makeRoundedBox(0.11 * S, 0.24 * S, 0.08 * S, 0.025 * S, 1, 2.5), matMagma, false);
    crestGem.position.set(0, crownBaseY + crestH * 0.42, 0.10 * S);
    animGroup.add(crestGem);

    const crownTopY = crownBaseY + crestH + 0.04 * S;

    // --- 6. Sculpted Porous Volcanic Boulders (Asymmetric Ground Detail) ---
    const rockBlobGeo = makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.18 * S, 0], r: 0.24 * S },
        { op: 'add', pos: [0.18 * S, 0.12 * S, 0.10 * S], r: 0.17 * S },
        { op: 'add', pos: [-0.15 * S, 0.14 * S, -0.08 * S], r: 0.18 * S },
        { op: 'sub', pos: [0.06 * S, 0.28 * S, 0.14 * S], r: 0.10 * S }
    ], { resolution: 14, blend: 0.08 * S, noiseAmp: 0.02 * S, seed: 41 }));

    const boulderA = makeMesh('statue_volcanic_rock_back_l', rockBlobGeo, matBasalt);
    placeOnPlinth(boulderA, plinthBase, { xRatio: 0.78, zRatio: -0.74, margin: 0.10 * S, embed: 0.03 * S });
    boulderA.rotation.y = 0.6 + (rand() - 0.5) * 0.12;

    const boulderB = makeMesh('statue_volcanic_rock_back_r', rockBlobGeo, matAsh);
    boulderB.scale.set(0.82, 0.78, 0.85);
    placeOnPlinth(boulderB, plinthBase, { xRatio: -0.76, zRatio: -0.76, margin: 0.10 * S, embed: 0.03 * S });
    boulderB.rotation.y = -1.2 + (rand() - 0.5) * 0.12;
    animGroup.add(boulderA, boulderB);
    rockBlobGeo.dispose();

    // --- 7. Conditional Structure: Flanking Magma Braziers & Obsidian Totem Staff ---
    if (hasBraziersAndRelic) {
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.18 * S, 0],
            [0.20 * S, 0.08 * S],
            [0.12 * S, 0.24 * S],
            [0.15 * S, 0.42 * S],
            [L.rBrazierTop, 0.58 * S],
            [L.rBrazierTop * 0.92, 0.66 * S],
            [L.rBrazierTop * 0.72, 0.66 * S],
            [L.rBrazierTop * 0.56, 0.56 * S],
            [0, 0.54 * S]
        ], 10);
        const emberGeo = makeFaceted(new THREE.DodecahedronGeometry(L.rBrazierTop * 0.62, 0));
        const rimGeo = makeLatheProfile([
            [0, 0.54 * S],
            [L.rBrazierTop + 0.03 * S, 0.54 * S],
            [L.rBrazierTop + 0.03 * S, 0.62 * S],
            [0, 0.62 * S]
        ], 10);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const brazier = markNamedPart(makeMesh(`statue_brazier_${tag}`, bowlGeo, matObsidian));
            placeOnPlinth(brazier, plinthBase, { xRatio: sx * 0.78, zRatio: 0.74, margin: 0.14 * S, embed: 0.025 * S });
            const rim = makeMesh(`statue_brazier_rim_${tag}`, rimGeo, matBronze);
            rim.position.copy(brazier.position);
            const embers = makeMesh(`statue_brazier_embers_${tag}`, emberGeo, matMagma, false);
            embers.scale.set(1.0, 0.62, 1.0);
            embers.position.set(brazier.position.x, brazier.position.y + 0.62 * S, brazier.position.z);
            animGroup.add(brazier, rim, embers);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        rimGeo.dispose();

        // Asymmetric Obsidian Totem Staff held in Right Hand (-X), grounded to tier 2 plinth
        const staffX = fistRPos[0];
        const staffZ = fistRPos[2];
        const staffBotY = tier2TopY - 0.02 * S;
        const staffTopY = crownBaseY + 0.42 * S * H;
        makeStrutBetween(
            'statue_relic_staff',
            [staffX, staffBotY, staffZ],
            [staffX, staffTopY, staffZ],
            [L.rStaff * 1.15, L.rStaff * 0.92],
            matObsidian,
            { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
        );

        const staffCollar = makeMesh(
            'statue_staff_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.24 * S, 0.03 * S, 1, 2.5)),
            matBronze
        );
        staffCollar.position.set(staffX, staffTopY - 0.04 * S, staffZ);
        animGroup.add(staffCollar);

        const staffGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.18 * S, 0));
        const staffCrystal = markNamedPart(makeMesh('statue_staff_crystal', staffGemGeo, matMagma, false));
        staffCrystal.scale.set(0.88, 1.45, 0.88);
        staffCrystal.position.set(staffX, staffTopY + 0.22 * S, staffZ);
        animGroup.add(staffCrystal);
        staffGemGeo.dispose();
    }

    // --- 8. Mandatory Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, crownTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, tier2TopY, L.tier2D * 0.36], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinthBase, plinthTier2], { name: 'col_statue_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lowerMonolith, torsoMesh, headMesh, crownCrest], { name: 'col_statue_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
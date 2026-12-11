// Asset: covered_battering_ram | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Wheeled medieval siege battering ram with pitched timber penthouse, swinging horned oak ram log,
// iron-banded spoked wheels, heraldic side shields, and night brazier lighting.

export const meta = {
    id: 'covered_battering_ram',
    name: 'Covered Battering Ram',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'siege_breacher', 'swinging_ram'],
    sceneTags: ['siege', 'medieval', 'battering_ram', 'military', 'wheeled', 'stylized_hero'],
    region: ['europe_medieval'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'iron_fortress', 'nordic_oak'] },
        ramLength: { type: 'number', group: 'proportion', default: 4.1, min: 3.5, max: 4.7, step: 0.2 },
        axleCount: { type: 'select', group: 'structure', default: '2_axle', options: ['2_axle', '3_axle'] },
        hasArmorPlating: { type: 'boolean', group: 'structure', default: true },
        ramSwing: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Siege Ram',
            values: { colorway: 'royal_crimson', ramLength: 4.1, axleCount: '2_axle', hasArmorPlating: true, ramSwing: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout Ram',
            values: { colorway: 'nordic_oak', ramLength: 3.5, axleCount: '2_axle', hasArmorPlating: false, ramSwing: 0.0, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand 6-Wheel Breacher',
            values: { colorway: 'iron_fortress', ramLength: 4.7, axleCount: '3_axle', hasArmorPlating: true, ramSwing: 0.6, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Night Siege Assault',
            values: { colorway: 'royal_crimson', ramLength: 4.3, axleCount: '2_axle', hasArmorPlating: true, ramSwing: 0.8, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Timber 6-Wheel Rig',
            values: { colorway: 'nordic_oak', ramLength: 4.5, axleCount: '3_axle', hasArmorPlating: false, ramSwing: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['medieval_siege_tower', 'medieval_trebuchet', 'castle_portcullis_gate', 'iron_siege_mantlet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'iron_fortress', 'nordic_oak'], 'royal_crimson');
    const ramLength = clamp(options.ramLength, 3.5, 4.7, 4.1);
    const axleCount = pick(options.axleCount, ['2_axle', '3_axle'], '2_axle');
    const hasArmorPlating = options.hasArmorPlating !== undefined ? Boolean(options.hasArmorPlating) : true;
    const ramSwing = clamp(options.ramSwing, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, ramLength, axleCount, hasArmorPlating, ramSwing, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        royal_crimson: {
            wood: '#8D5E36', woodDark: '#5B3A1E', hide: '#6D4B32',
            iron: '#3E4550', brass: '#D4A24C', cloth: '#B83240',
            crestBg: '#3D1E24', ember: '#FF9E2C'
        },
        iron_fortress: {
            wood: '#6E533B', woodDark: '#443222', hide: '#4C433B',
            iron: '#353C47', brass: '#BFA054', cloth: '#2F5FA8',
            crestBg: '#1E2C44', ember: '#FF8A2B'
        },
        nordic_oak: {
            wood: '#A37243', woodDark: '#6C4725', hide: '#7C5D40',
            iron: '#4A525E', brass: '#D9AE58', cloth: '#2F7D4E',
            crestBg: '#1D3E2B', ember: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;

    const rWheel = 0.48 * S;
    const tireW = 0.24 * S;
    const chassisLen = ramLength * 0.86 * S;
    const frameW = 1.56 * S;
    const frameHalfW = frameW * 0.5;
    const trackHalfW = frameHalfW + 0.26 * S;
    const sillY = rWheel + 0.14 * S;
    const deckY = sillY + 0.08 * S;
    const eaveY = deckY + 1.06 * S;
    const roofPitchH = 1.06 * S;
    const ridgeY = eaveY + roofPitchH;
    const roofW = frameW + 0.86 * S;
    const roofD = chassisLen + 0.44 * S;
    const roofSag = 0.045 * S;
    const logLen = ramLength * 1.12 * S;
    const logHalfLen = logLen * 0.5;
    const ramLogY = deckY + 0.56 * S;
    const ramPivotY = ridgeY - 0.16 * S;
    const frontAxleZ = chassisLen * 0.33;
    const rearAxleZ = -chassisLen * 0.33;

    const L = strictLayout({
        S, rWheel, tireW, chassisLen, frameW, frameHalfW, trackHalfW,
        sillY, deckY, eaveY, roofPitchH, ridgeY, roofW, roofD, roofSag,
        logLen, logHalfLen, ramLogY, ramPivotY, frontAxleZ, rearAxleZ,
        hasMiddleAxle: axleCount === '3_axle' ? 1 : 0,
        hasArmor: hasArmorPlating ? 1 : 0
    });

    const matWood = makeMat('mat_ram_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_ram_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.03, microKind: 'bark', weathering: 'subtle'
    });
    const matHideRoof = makeMat('mat_ram_hide_roof', 'secondary_trim', {
        color: pal.hide, roughness: 0.86, metalness: 0.02, microKind: 'leather', weathering: 'subtle'
    });
    const matIron = makeMat('mat_ram_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_ram_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWheelWood = makeMat('mat_ram_wheel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matWheelIron = makeMat('mat_ram_wheel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRope = makeMat('mat_ram_rope', 'cloth_accent', {
        color: '#C2A378', roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matCloth = makeMat('mat_ram_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matEmber = makeMat('mat_ram_ember', 'emissive_core', {
        color: pal.ember, roughness: 0.16, metalness: 0.05,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.55
    });

    const matHeraldicDecal = makeCanvasDecal('mat_ram_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.cloth,
            accentColor: pal.brass,
            transparentBg: true
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.028;
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = pal.brass;
        ctx.font = `bold ${Math.round(w * 0.09)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BREACHER', w * 0.5, h * 0.84, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.12, transparent: true, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        if (matByName.mat_ram_wood) matByName.mat_ram_wood.color.set(p.wood);
        if (matByName.mat_ram_wheel_wood) matByName.mat_ram_wheel_wood.color.set(p.wood);
        if (matByName.mat_ram_wood_dark) matByName.mat_ram_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ram_hide_roof) matByName.mat_ram_hide_roof.color.set(p.hide);
        if (matByName.mat_ram_iron) matByName.mat_ram_iron.color.set(p.iron);
        if (matByName.mat_ram_wheel_iron) matByName.mat_ram_wheel_iron.color.set(p.iron);
        if (matByName.mat_ram_brass) matByName.mat_ram_brass.color.set(p.brass);
        if (matByName.mat_ram_cloth) matByName.mat_ram_cloth.color.set(p.cloth);
        if (matByName.mat_ram_ember) {
            matByName.mat_ram_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_ram_ember, p.ember, 0.25);
            setNightEmissive(matByName.mat_ram_ember, p.ember, 1.55);
        }
    });

    // 1. Single-Root Kinematic Tree: animGroup -> chassis_pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 2. Lower Timber Chassis Frame, Cross-Bearers & Deck
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, L.chassisLen, 0.022 * S, 2, 2.4));
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sill = makeMesh(`chassis_sill_${tag}`, sillGeo, matWoodDark);
        sill.position.set(sgn * L.frameHalfW, L.sillY, 0);
        chassisPivot.add(sill);
        if (idx === 0) markNamedPart(sill);
    }
    sillGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - 0.14 * S, 0.16 * S, 0.16 * S, 0.018 * S, 2, 2.4));
    const crossZs = [-L.chassisLen * 0.44, -L.chassisLen * 0.15, L.chassisLen * 0.15, L.chassisLen * 0.44];
    for (const [ci, cz] of crossZs.entries()) {
        const cross = makeMesh(`chassis_crossbeam_${ci}`, crossGeo, matWoodDark);
        cross.position.set(0, L.sillY - 0.014 * S, cz);
        chassisPivot.add(cross);
    }
    crossGeo.dispose();

    const deckPlankGeo = makeRoundedBox(L.frameW - 0.22 * S, 0.065 * S, L.chassisLen * 0.86, 0.012 * S, 2, 2.5);
    const deckFloor = markNamedPart(makeMesh('crew_deck_floor', deckPlankGeo, matWood));
    deckFloor.position.set(0, L.deckY, -0.04 * S);
    chassisPivot.add(deckFloor);
    deckPlankGeo.dispose();

    // Rear boarding step & crew push-bar
    const rearStep = makeMesh('rear_boarding_step', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.62, 0.07 * S, 0.24 * S, 0.014 * S, 2, 2.4)), matWoodDark);
    rearStep.position.set(0, L.sillY - 0.08 * S, -L.chassisLen * 0.5 - 0.10 * S);
    chassisPivot.add(rearStep);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`push_bar_arm_${tag}`, [sgn * L.frameHalfW * 0.82, L.sillY + 0.12 * S, -L.chassisLen * 0.48], [sgn * L.frameHalfW * 0.82, L.deckY + 0.56 * S, -L.chassisLen * 0.5 - 0.34 * S], 0.036 * S, matIron, { parent: chassisPivot });
    }
    makeStrutBetween('rear_crew_push_bar', [-L.frameHalfW * 0.88, L.deckY + 0.56 * S, -L.chassisLen * 0.5 - 0.34 * S], [L.frameHalfW * 0.88, L.deckY + 0.56 * S, -L.chassisLen * 0.5 - 0.34 * S], 0.042 * S, matWood, { parent: chassisPivot });

    // Front heavy iron bumper & iron sill corner brackets
    const frontBumper = makeMesh('front_ram_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.20 * S, 0.22 * S, 0.18 * S, 0.022 * S, 2, 2.3)), matIron);
    frontBumper.position.set(0, L.sillY, L.chassisLen * 0.5 + 0.04 * S);
    chassisPivot.add(frontBumper);

    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.016 * S, 0.036 * S], [0, 0.036 * S]], 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const bx of [-0.62, -0.26, 0.26, 0.62]) {
        const bolt = makeMesh(`bumper_stud_${bx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(bx) * 10)}`, boltGeo, matBrass);
        bolt.position.set(bx * S, L.sillY, L.chassisLen * 0.5 + 0.12 * S);
        chassisPivot.add(bolt);
    }
    boltGeo.dispose();

    // 3. A-Frame Timber Posts, Eave Beams, Roof Trusses & Ridge Beam
    const postZs = [-L.chassisLen * 0.43, 0, L.chassisLen * 0.43];
    const postH = L.eaveY - L.sillY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, postH + 0.08 * S, 0.14 * S, 0.018 * S, 2, 2.4));
    for (const [pi, pz] of postZs.entries()) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = makeMesh(`frame_post_${pi}_${tag}`, postGeo, matWoodDark);
            post.position.set(sgn * L.frameHalfW, L.sillY + postH * 0.5, pz);
            chassisPivot.add(post);
            // Rafter from eave to ridge
            makeStrutBetween(`roof_rafter_${pi}_${tag}`, [sgn * (L.frameHalfW + 0.14 * S), L.eaveY - 0.02 * S, pz], [0, L.ridgeY - 0.03 * S, pz], 0.062 * S, matWoodDark, { parent: chassisPivot });
            // Diagonal knee brace
            makeStrutBetween(`knee_brace_${pi}_${tag}`, [sgn * L.frameHalfW, L.eaveY - 0.42 * S, pz], [sgn * (L.frameHalfW - 0.34 * S), L.eaveY + 0.16 * S, pz], 0.038 * S, matWood, { parent: chassisPivot });
        }
        // Upper collar tie (clear above ram suspension)
        if (pi !== 1) {
            makeStrutBetween(`gable_collar_tie_${pi}`, [-L.frameHalfW * 0.56, L.eaveY + L.roofPitchH * 0.46, pz], [L.frameHalfW * 0.56, L.eaveY + L.roofPitchH * 0.46, pz], 0.048 * S, matWoodDark, { parent: chassisPivot });
        }
    }
    postGeo.dispose();

    const eaveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.15 * S, L.chassisLen + 0.24 * S, 0.018 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const eave = makeMesh(`eave_beam_${sgn > 0 ? 'l' : 'r'}`, eaveGeo, matWoodDark);
        eave.position.set(sgn * L.frameHalfW, L.eaveY, 0);
        chassisPivot.add(eave);
    }
    eaveGeo.dispose();

    const ridgeBeam = markNamedPart(makeMesh('roof_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, L.roofD + 0.18 * S, 0.022 * S, 2, 2.3)), matWoodDark));
    ridgeBeam.position.set(0, L.ridgeY + 0.03 * S, 0);
    chassisPivot.add(ridgeBeam);

    // Ridge iron end-caps & finials
    const finialGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.065 * S, 0.08 * S], [0.025 * S, 0.14 * S], [0.045 * S, 0.22 * S], [0, 0.30 * S]], 8);
    for (const [fi, fz] of [L.roofD * 0.5 + 0.02 * S, -L.roofD * 0.5 - 0.02 * S].entries()) {
        const finial = makeMesh(`ridge_finial_${fi === 0 ? 'front' : 'rear'}`, finialGeo, matIron);
        finial.position.set(0, L.ridgeY + 0.10 * S, fz);
        chassisPivot.add(finial);
    }
    finialGeo.dispose();

    // 4. Pitched Protective Timber & Hide Roof (ridgeAxis: 'z')
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.10 * S, L.roofSag, { ridgeAxis: 'z' });
    const roofMesh = markNamedPart(makeMesh('penthouse_pitched_roof', roofGeo, matHideRoof));
    roofMesh.position.set(0, L.eaveY - 0.04 * S, 0);
    chassisPivot.add(roofMesh);
    roofGeo.dispose();

    // Iron ridge straps hugging the roof crest
    const strapCount = L.hasMiddleAxle ? 5 : 4;
    for (let si = 0; si < strapCount; si++) {
        const u = strapCount > 1 ? si / (strapCount - 1) : 0.5;
        const sz = -L.roofD * 0.40 + u * L.roofD * 0.80;
        const strapCap = makeMesh(`ridge_iron_strap_${si}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.23 * S, 0.11 * S, 0.014 * S, 2, 2.5)), matIron);
        strapCap.position.set(0, L.ridgeY + 0.035 * S, sz);
        chassisPivot.add(strapCap);
    }

    // 5. Armored Side Pavise Walls, Recessed Arrow Slits & 512px Heraldic Decals
    const sideWallH = (L.eaveY - L.sillY) * 0.88;
    const sideWallL = L.chassisLen * 0.88;
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, sideWallH, sideWallL, 0.014 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.frameHalfW + 0.042 * S);
        const wallY = L.sillY + sideWallH * 0.5 + 0.04 * S;
        const wall = makeMesh(`side_timber_wall_${tag}`, sideWallGeo, matWood);
        wall.position.set(wallX, wallY, 0);
        chassisPivot.add(wall);

        // Recessed iron-trimmed arrow slits on each flank (upAxis '+x' / '-x')
        for (const [si, sz] of [-L.chassisLen * 0.24, L.chassisLen * 0.24].entries()) {
            const slit = makeMesh(`arrow_slit_${tag}_${si}`, makeRecessedPanel(0.065 * S, 0.34 * S, 0.24 * S, 0.04 * S, 0.035 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matIron);
            slit.position.set(wallX + sgn * 0.032 * S, wallY + 0.08 * S, sz);
            chassisPivot.add(slit);
        }

        // 512px Heraldic crest decal centered on each outer flank
        mountSurfaceDecal(`heraldry_decal_${tag}`, wall, matHeraldicDecal, [0.58 * S, 0.58 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.007 * S,
            conformToSurface: 'auto',
            parent: chassisPivot
        });
    }
    sideWallGeo.dispose();

    // Front gable heraldic crest plaque above ram opening
    const frontCrestPlate = makeMesh('front_gable_crest_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.52 * S, 0.065 * S, 0.014 * S, 2, 2.4)), matIron);
    frontCrestPlate.position.set(0, L.eaveY + L.roofPitchH * 0.54, L.chassisLen * 0.45 + 0.04 * S);
    chassisPivot.add(frontCrestPlate);
    mountSurfaceDecal('heraldry_decal_front', frontCrestPlate, matHeraldicDecal, [0.46 * S, 0.42 * S], {
        face: '+z',
        surfaceOffset: 0.006 * S,
        conformToSurface: 'auto',
        parent: chassisPivot
    });

    // 6. Optional Heavy Roof Iron Armor Plating, Side Pavise Trim & Asymmetric War Banner (Structure Knob)
    if (hasArmorPlating) {
        const slopeAng = Math.atan2(L.roofPitchH, L.roofW * 0.5);
        const plateRows = 3;
        const plateW = (L.roofW * 0.5) / plateRows * 0.92;
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.038 * S, L.roofD * 0.92, 0.008 * S, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let ri = 0; ri < plateRows; ri++) {
                const u = (ri + 0.5) / plateRows;
                const px = sgn * (0.14 * S + u * (L.roofW * 0.46 - 0.14 * S));
                const py = L.eaveY - 0.04 * S + evalFlaredRoofY(px, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'z') + 0.062 * S;
                const plate = makeMesh(`roof_armor_plate_${tag}_${ri}`, plateGeo, matIron);
                plate.position.set(px, py, 0);
                plate.rotation.z = -sgn * slopeAng;
                chassisPivot.add(plate);
            }
            // Lower iron skirt rail along side wall
            const skirt = makeMesh(`side_armor_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.16 * S, L.chassisLen * 0.90, 0.010 * S, 2, 2.5)), matIron);
            skirt.position.set(sgn * (L.frameHalfW + 0.088 * S), L.sillY + 0.16 * S, 0);
            chassisPivot.add(skirt);
        }
        plateGeo.dispose();

        // Hero Asymmetry (Right flank -X): Cantilevered heraldic war banner
        const bannerZ = -L.chassisLen * 0.20;
        const poleBase = [-L.frameHalfW - 0.02 * S, L.eaveY - 0.08 * S, bannerZ];
        const poleTip = [-L.roofW * 0.5 - 0.24 * S, L.eaveY + 0.34 * S, bannerZ];
        makeStrutBetween('asymm_banner_pole', poleBase, poleTip, 0.026 * S, matIron, { parent: chassisPivot });
        const bannerGeo = makeSubdividedSheet(0.36 * S, 0.72 * S, 0.016 * S, {
            segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.06 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = makeMesh('asymm_war_banner', bannerGeo, matCloth);
        bannerMesh.receiveShadow = false;
        bannerMesh.position.set(poleTip[0] + 0.08 * S, poleTip[1] - 0.02 * S, bannerZ);
        bannerMesh.rotation.y = Math.PI * 0.5;
        chassisPivot.add(bannerMesh);
        bannerGeo.dispose();
    }

    // Hero Asymmetry (Left flank +X): Coiled siege rope & supply crate on rear deck
    const ropeCoilGeo = new THREE.TorusGeometry(0.14 * S, 0.036 * S, 8, 16);
    ropeCoilGeo.rotateY(Math.PI * 0.5);
    const ropeCoil = makeMesh('asymm_siege_rope_coil', ropeCoilGeo, matRope);
    ropeCoil.position.set(L.frameHalfW + 0.105 * S, L.sillY + 0.42 * S, -L.chassisLen * 0.14);
    chassisPivot.add(ropeCoil);
    ropeCoilGeo.dispose();

    const supplyCrate = makeMesh('rear_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.32 * S, 0.36 * S, 0.016 * S, 2, 2.4)), matWoodDark);
    supplyCrate.position.set(L.frameHalfW - 0.30 * S, L.deckY + 0.19 * S, -L.chassisLen * 0.32);
    supplyCrate.rotation.y = (rand() - 0.5) * 0.12;
    chassisPivot.add(supplyCrate);

    // 7. Front Hanging Fire Braziers & Rear Storm Lantern (Night Mode Focal Accents)
    const brazierCupGeo = makeLatheProfile([[0, 0], [0.06 * S, 0.01 * S], [0.11 * S, 0.12 * S], [0.12 * S, 0.16 * S], [0.095 * S, 0.16 * S], [0.08 * S, 0.06 * S], [0, 0.05 * S]], 8);
    const emberCoalGeo = makeLatheProfile([[0, 0], [0.085 * S, 0.02 * S], [0.072 * S, 0.09 * S], [0.03 * S, 0.13 * S], [0, 0.14 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.frameHalfW + 0.18 * S);
        const bz = L.chassisLen * 0.46;
        makeStrutBetween(`brazier_arm_${tag}`, [sgn * L.frameHalfW, L.eaveY - 0.02 * S, bz], [bx, L.eaveY - 0.06 * S, bz + 0.12 * S], 0.022 * S, matIron, { parent: chassisPivot });
        makeStrutBetween(`brazier_chain_${tag}`, [bx, L.eaveY - 0.06 * S, bz + 0.12 * S], [bx, L.eaveY - 0.32 * S, bz + 0.12 * S], 0.014 * S, matIron, { parent: chassisPivot });
        const cup = makeMesh(`front_brazier_${tag}`, brazierCupGeo, matIron);
        cup.position.set(bx, L.eaveY - 0.44 * S, bz + 0.12 * S);
        const coal = makeMesh(`brazier_ember_${tag}`, emberCoalGeo, matEmber, false);
        coal.position.set(bx, L.eaveY - 0.35 * S, bz + 0.12 * S);
        chassisPivot.add(cup, coal);
    }
    brazierCupGeo.dispose();
    emberCoalGeo.dispose();

    // Rear storm lantern hanging under rear gable
    const rearLanternZ = -L.chassisLen * 0.44;
    makeStrutBetween('rear_lantern_hook', [0, L.eaveY + L.roofPitchH * 0.46, rearLanternZ], [0, L.eaveY + L.roofPitchH * 0.46 - 0.20 * S, rearLanternZ], 0.014 * S, matIron, { parent: chassisPivot });
    const lanternCage = makeMesh('rear_lantern_cage', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.014 * S, 2, 2.4)), matIron);
    lanternCage.position.set(0, L.eaveY + L.roofPitchH * 0.46 - 0.30 * S, rearLanternZ);
    const lanternCore = makeMesh('rear_lantern_glow', makeRoundedBox(0.095 * S, 0.14 * S, 0.095 * S, 0.012 * S, 1, 2.6), matEmber, false);
    lanternCore.position.set(0, L.eaveY + L.roofPitchH * 0.46 - 0.30 * S, rearLanternZ);
    chassisPivot.add(lanternCage, lanternCore);

    // 8. Suspended Swinging Battering Ram Assembly (ram_swing_pivot -> ram_swing_offset)
    const ramSwingPivot = markNamedPart(mountPivotAtLocal('ram_swing_pivot', chassisPivot, [0, L.ramPivotY, 0], {
        role: 'ram_pendulum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 24] }
    }));
    const swingRad = ramSwing * 0.32;
    const ramSwingOffset = makeOffsetGroup(ramSwingPivot, 'ram_swing_offset', { rot: [swingRad, 0, 0] });
    const ramLocalY = L.ramLogY - L.ramPivotY;

    // Massive tapered oak battering ram log along Z
    const logGeo = makeLatheProfile([
        [0, -L.logHalfLen],
        [0.21 * S, -L.logHalfLen],
        [0.23 * S, -L.logHalfLen * 0.5],
        [0.25 * S, 0],
        [0.27 * S, L.logHalfLen * 0.65],
        [0.285 * S, L.logHalfLen * 0.88],
        [0, L.logHalfLen * 0.88]
    ], 14);
    logGeo.rotateX(Math.PI * 0.5);
    const ramLogMesh = markNamedPart(makeMesh('battering_ram_log', logGeo, matWood));
    ramLogMesh.position.set(0, ramLocalY, 0);
    ramSwingOffset.add(ramLogMesh);
    logGeo.dispose();

    // Iron reinforcement bands + suspension chains from ridge beam to log
    const bandGeo = makeLatheProfile([
        [0.24 * S, -0.055 * S], [0.305 * S, -0.055 * S],
        [0.305 * S, 0.055 * S], [0.24 * S, 0.055 * S], [0.24 * S, -0.055 * S]
    ], 14);
    bandGeo.rotateX(Math.PI * 0.5);
    const bandZs = [-L.logHalfLen * 0.62, -L.logHalfLen * 0.16, L.logHalfLen * 0.30, L.logHalfLen * 0.68];
    for (const [bi, bz] of bandZs.entries()) {
        const band = makeMesh(`ram_iron_band_${bi}`, bandGeo, matIron);
        band.position.set(0, ramLocalY, bz);
        ramSwingOffset.add(band);
    }
    bandGeo.dispose();

    // Twin front & rear heavy suspension chains
    for (const [ci, cz] of [-L.logHalfLen * 0.16, L.logHalfLen * 0.30].entries()) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`ram_chain_${ci}_${tag}`, [sgn * 0.08 * S, 0.02 * S, cz], [sgn * 0.24 * S, ramLocalY + 0.18 * S, cz], 0.026 * S, matIron, { parent: ramSwingOffset });
        }
        const shackle = makeMesh(`ram_ridge_shackle_${ci}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.14 * S, 0.014 * S, 2, 2.5)), matIron);
        shackle.position.set(0, 0.02 * S, cz);
        ramSwingOffset.add(shackle);
    }

    // Crew side pull handles along rear log
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [hi, hz] of [-L.logHalfLen * 0.72, -L.logHalfLen * 0.42].entries()) {
            makeStrutBetween(`ram_pull_handle_${tag}_${hi}`, [sgn * 0.18 * S, ramLocalY, hz], [sgn * 0.48 * S, ramLocalY - 0.02 * S, hz], 0.026 * S, matRope, { parent: ramSwingOffset });
        }
    }

    // Sculpted Cast-Iron Horned Ram Head at +Z tip
    const headBaseZ = L.logHalfLen * 0.84;
    const headCollarGeo = makeLatheProfile([
        [0, 0], [0.31 * S, 0], [0.33 * S, 0.16 * S], [0.29 * S, 0.34 * S], [0, 0.34 * S]
    ], 12);
    headCollarGeo.rotateX(Math.PI * 0.5);
    const headCollar = markNamedPart(makeMesh('ram_head_iron_collar', headCollarGeo, matIron));
    headCollar.position.set(0, ramLocalY, headBaseZ);
    ramSwingOffset.add(headCollar);
    headCollarGeo.dispose();

    const headBrow = makeMesh('ram_head_brow', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.46 * S, 0.42 * S, 0.055 * S, 2, 2.2, 0.88)), matIron);
    headBrow.position.set(0, ramLocalY + 0.03 * S, headBaseZ + 0.30 * S);
    const headSnout = makeMesh('ram_head_snout', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.32 * S, 0.34 * S, 0.042 * S, 2, 2.2, 0.82)), matBrass);
    headSnout.position.set(0, ramLocalY - 0.05 * S, headBaseZ + 0.56 * S);
    ramSwingOffset.add(headBrow, headSnout);

    // Sweeping twin curved iron ram horns + glowing ember eyes
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hornPts = [
            [sgn * 0.22 * S, ramLocalY + 0.18 * S, headBaseZ + 0.34 * S],
            [sgn * 0.44 * S, ramLocalY + 0.28 * S, headBaseZ + 0.22 * S],
            [sgn * 0.50 * S, ramLocalY + 0.06 * S, headBaseZ + 0.02 * S],
            [sgn * 0.42 * S, ramLocalY - 0.14 * S, headBaseZ + 0.14 * S],
            [sgn * 0.34 * S, ramLocalY - 0.08 * S, headBaseZ + 0.28 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.095 * S, 0.082 * S, 0.065 * S, 0.045 * S, 0.024 * S], 14, 8);
        const horn = makeMesh(`ram_head_horn_${tag}`, hornGeo, matBrass);
        ramSwingOffset.add(horn);
        hornGeo.dispose();

        const eye = makeMesh(`ram_head_eye_${tag}`, makeRoundedBox(0.06 * S, 0.05 * S, 0.06 * S, 0.012 * S, 1, 2.5), matEmber, false);
        eye.position.set(sgn * 0.24 * S, ramLocalY + 0.08 * S, headBaseZ + 0.48 * S);
        ramSwingOffset.add(eye);
    }

    // 9. Medieval Iron-Banded Spoked Siege Wheels & Axles
    const ironTireGeo = makeLatheProfile([
        [L.rWheel - 0.044 * S, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.5],
        [L.rWheel, L.tireW * 0.5],
        [L.rWheel - 0.044 * S, L.tireW * 0.5],
        [L.rWheel - 0.044 * S, -L.tireW * 0.5]
    ], 18);
    ironTireGeo.rotateZ(Math.PI * 0.5);

    const woodRimGeo = makeLatheProfile([
        [L.rWheel - 0.125 * S, -L.tireW * 0.44],
        [L.rWheel - 0.040 * S, -L.tireW * 0.44],
        [L.rWheel - 0.040 * S, L.tireW * 0.44],
        [L.rWheel - 0.125 * S, L.tireW * 0.44],
        [L.rWheel - 0.125 * S, -L.tireW * 0.44]
    ], 18);
    woodRimGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.tireW * 0.62],
        [0.11 * S, -L.tireW * 0.62],
        [0.145 * S, -L.tireW * 0.36],
        [0.145 * S, L.tireW * 0.36],
        [0.11 * S, L.tireW * 0.62],
        [0, L.tireW * 0.62]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    const spokeLen = (L.rWheel - 0.11 * S) * 1.92;
    const spokeGeo = makeRoundedBox(L.tireW * 0.38, spokeLen, 0.068 * S, 0.012 * S, 1, 2.4);

    const axles = [
        ['f', L.frontAxleZ, true],
        ...(L.hasMiddleAxle ? [['m', 0, false]] : []),
        ['r', L.rearAxleZ, false]
    ];

    for (const [axleTag, zPos, canSteer] of axles) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.068 * S, matWoodDark, { parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            // Iron pillow-block bracket bridging axle to chassis sill
            const bracket = makeMesh(`axle_bracket_${axleTag}${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.18 * S, 0.014 * S, 1, 2.5)), matIron);
            bracket.position.set(sgn * L.frameHalfW, L.rWheel + 0.07 * S, zPos);
            chassisPivot.add(bracket);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-20, 20] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });

            wPivot.add(
                makeMesh(`wheel_tire_${axleTag}${side}`, ironTireGeo, matWheelIron),
                makeMesh(`wheel_felloe_${axleTag}${side}`, woodRimGeo, matWheelWood),
                makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelIron)
            );
            for (let k = 0; k < 4; k++) {
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelWood);
                spoke.rotation.x = (k * Math.PI) / 4;
                wPivot.add(spoke);
            }
        }
    }
    ironTireGeo.dispose();
    woodRimGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();

    // 10. Strongly-Bound Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.04 * S, -L.chassisLen * 0.26], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', ramSwingOffset, [0, ramLocalY, headBaseZ + 0.76 * S], [0, 0, 0], {
        accepts: ['vfx_impact', 'vfx_muzzle']
    });

    addAutoCollider(chassisPivot, {
        name: 'col_siege_penthouse',
        type: 'box',
        parentNode: chassisPivot,
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_battering_log',
        type: 'capsule',
        parentNode: ramSwingOffset,
        center: [0, ramLocalY, 0.14 * S],
        radius: 0.30 * S,
        height: L.logLen * 0.96,
        axis: 'z',
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}
// Asset: post_apocalyptic_gate | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Fortified wasteland scrap compound gateway with articulated double leaves, overhead gantry, and optional watchbox/razor-wire crest.
// Rig: static_diorama + zeroed door_l_pivot/door_r_pivot hinges & skinned pennant banner | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'post_apocalyptic_gate',
    name: 'Post-Apocalyptic Scrap Gate',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'openable_gate', 'night_lights', 'equippable_sockets'],
    sceneTags: ['gate', 'post_apocalyptic', 'wasteland', 'fortification', 'scrap', 'compound', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_iron', options: ['rust_iron', 'hazard_ochre', 'toxic_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        hasWatchtowerAndWire: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rust Bastion Gate',
            values: { colorway: 'rust_iron', accentColor: '', gateWidth: 4.8, hasWatchtowerAndWire: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Gate',
            values: { colorway: 'rust_iron', accentColor: '', gateWidth: 4.0, hasWatchtowerAndWire: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Gate',
            values: { colorway: 'hazard_ochre', accentColor: '', gateWidth: 5.6, hasWatchtowerAndWire: true, openAmount: 0.45, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Searchlight Alert',
            values: { colorway: 'toxic_olive', accentColor: '#FF9E2C', gateWidth: 5.2, hasWatchtowerAndWire: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Salvage Arch',
            values: { colorway: 'hazard_ochre', accentColor: '#00E5FF', gateWidth: 4.4, hasWatchtowerAndWire: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wasteland_watchtower', 'scrap_perimeter_wall', 'rusted_fuel_barrel_cluster', 'post_apocalyptic_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_iron', 'hazard_ochre', 'toxic_olive'], 'rust_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateWidth = clamp(options.gateWidth, 4.0, 5.6, 4.8);
    const hasWatchtowerAndWire = options.hasWatchtowerAndWire !== undefined ? Boolean(options.hasWatchtowerAndWire) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateWidth, hasWatchtowerAndWire, openAmount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_iron: {
            corrugated: '#A84E32', plateAlt: '#4A6B70', concrete: '#7D8082', asphalt: '#363A40',
            steel: '#3A414A', hazard: '#D89E32', cloth: '#B83C34', sandbag: '#A39278', glow: '#FF9E2C'
        },
        hazard_ochre: {
            corrugated: '#C28A38', plateAlt: '#8A3E32', concrete: '#8A8376', asphalt: '#3B3936',
            steel: '#373D45', hazard: '#E0AE38', cloth: '#9E342C', sandbag: '#B5A184', glow: '#FFB038'
        },
        toxic_olive: {
            corrugated: '#566648', plateAlt: '#3F4F52', concrete: '#6E7478', asphalt: '#30343A',
            steel: '#323840', hazard: '#D6AA34', cloth: '#A64632', sandbag: '#8D8672', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const openW = gateWidth * 0.56 * S;
    const pillarW = 1.16 * S;
    const pillarD = 1.44 * S;
    const pillarH = 3.55 * S;
    const plinthH = 0.24 * S;
    const pillarX = openW * 0.5 + pillarW * 0.5;
    const totalSpanW = openW + pillarW * 2;
    const lintelH = 0.72 * S;
    const lintelY = plinthH + pillarH - lintelH * 0.52;
    const catwalkY = lintelY + lintelH * 0.5 + 0.06 * S;
    const gateBaseY = plinthH + 0.04 * S;
    const gateH = pillarH - lintelH - 0.14 * S;
    const leafW = openW * 0.5 - 0.045 * S;

    const L = strictLayout({
        S, openW, pillarW, pillarD, pillarH, pillarX, totalSpanW,
        plinthW: totalSpanW + 1.55 * S, plinthH, plinthD: 3.15 * S,
        lintelW: totalSpanW + 0.36 * S, lintelH, lintelD: 1.24 * S, lintelY, catwalkY,
        gateBaseY, gateH, leafW, leafThick: 0.14 * S,
        openAng: openAmount * (74 * Math.PI / 180),
        rDrum: 0.28 * S, rPole: 0.048 * S, rBeacon: 0.105 * S, rSpike: 0.038 * S, rTire: 0.34 * S,
        hasWatchtowerAndWire
    });

    const matConcrete = makeMat('mat_gate_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matAsphalt = makeMat('mat_gate_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matCorrugated = makeMat('mat_gate_corrugated', 'primary_surface', {
        color: pal.corrugated, roughness: 0.62, metalness: 0.24, hdrMetalness: 0.54, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matPlateAlt = makeMat('mat_gate_plate_alt', 'primary_surface', {
        color: pal.plateAlt, roughness: 0.64, metalness: 0.22, hdrMetalness: 0.52, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
    });
    const matHazard = makeMat('mat_gate_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines'
    });
    const matCloth = makeMat('mat_gate_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matSandbag = makeMat('mat_gate_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_gate_rubber', 'secondary_trim', {
        color: '#2B2F35', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_gate_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_concrete) matByName.mat_gate_concrete.color.set(p.concrete);
        if (matByName.mat_gate_asphalt) matByName.mat_gate_asphalt.color.set(p.asphalt);
        if (matByName.mat_gate_corrugated) matByName.mat_gate_corrugated.color.set(p.corrugated);
        if (matByName.mat_gate_plate_alt) matByName.mat_gate_plate_alt.color.set(p.plateAlt);
        if (matByName.mat_gate_steel) matByName.mat_gate_steel.color.set(p.steel);
        if (matByName.mat_gate_hazard) matByName.mat_gate_hazard.color.set(p.hazard);
        if (matByName.mat_gate_cloth) matByName.mat_gate_cloth.color.set(p.cloth);
        if (matByName.mat_gate_sandbag) matByName.mat_gate_sandbag.color.set(p.sandbag);
        if (matByName.mat_gate_beacon) {
            matByName.mat_gate_beacon.color.set(g);
            setDayEmissive(matByName.mat_gate_beacon, g, 0.26);
            setNightEmissive(matByName.mat_gate_beacon, g, 1.55);
        }
    });

    // 1. Plinth & Roadway Threshold
    const plinth = markNamedPart(makeMesh('gate_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.38), matAsphalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const thresholdSlab = makeMesh('gate_threshold_slab', makeRoundedBox(L.openW + 0.28 * S, 0.05 * S, L.plinthD - 0.18 * S, 0.016 * S, 1, 2.5), matConcrete);
    thresholdSlab.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(thresholdSlab);

    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`gate_wheel_curb_${sgn > 0 ? 'r' : 'l'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.plinthD - 0.42 * S, 0.025 * S, 1, 2.5)), matHazard);
        curb.position.set(sgn * (L.openW * 0.5 - 0.06 * S), L.plinthH + 0.08 * S, 0);
        animGroup.add(curb);
    }

    // 2. Twin Battered Concrete Bastion Pillars + Armor Plates + Buttresses
    const bastionMeshes = {};
    const armorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 1.32 * S, 0.09 * S, 0.02 * S, 1, 2.5));
    const rivetGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.016 * S], [0.018 * S, 0.030 * S], [0, 0.034 * S]], 8);

    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        const bx = sgn * L.pillarX;
        const baseCollar = makeMesh(`bastion_collar_${sideTag}`, makeRoundedBox(L.pillarW + 0.22 * S, 0.42 * S, L.pillarD + 0.22 * S, 0.05 * S, 2, 2.45), matConcrete);
        baseCollar.position.set(bx, L.plinthH + 0.19 * S, 0);
        animGroup.add(baseCollar);

        const pillar = markNamedPart(makeMesh(`bastion_${sideTag}`, makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.06 * S, 2, 2.42, 0.90), matConcrete));
        pillar.position.set(bx, L.plinthH + L.pillarH * 0.5 - 0.02 * S, 0);
        animGroup.add(pillar);
        bastionMeshes[sideTag] = pillar;

        const cap = makeMesh(`bastion_cap_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.12 * S, 0.20 * S, L.pillarD + 0.12 * S, 0.04 * S, 2, 2.45)), matSteel);
        cap.position.set(bx, L.plinthH + L.pillarH + 0.06 * S, 0);
        animGroup.add(cap);

        // Front & back bolted scrap armor plates (angled slightly to match 0.90 taper)
        const wallSlope = Math.atan2(L.pillarD * 0.5 * 0.10, L.pillarH);
        const plateY = L.plinthH + 1.65 * S;
        const taperAtPlate = 1 - 0.10 * ((plateY - L.plinthH) / L.pillarH);
        for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
            const plate = makeMesh(`bastion_plate_${sideTag}_${fTag}`, armorPlateGeo, sideTag === 'l' ? matCorrugated : matPlateAlt);
            plate.position.set(bx, plateY, sz * (L.pillarD * 0.5 * taperAtPlate + 0.045 * S));
            plate.rotation.x = sz * (-wallSlope);
            animGroup.add(plate);
        }

        // Outer steel buttress struts anchoring bastion into plinth
        const outerX = bx + sgn * (L.pillarW * 0.46);
        const footX = Math.min(Math.abs(bx + sgn * (L.pillarW * 0.5 + 0.52 * S)), L.plinthW * 0.5 - 0.14 * S) * sgn;
        for (const sz of [-0.42 * S, 0.42 * S]) {
            makeStrutBetween(`bastion_buttress_${sideTag}_${sz > 0 ? 'f' : 'b'}`,
                [outerX, L.plinthH + 2.15 * S, sz],
                [footX, L.plinthH + 0.02 * S, sz],
                0.065 * S, matSteel, { parent: animGroup, embed: 0.04 * S }
            );
        }

        // Corner bumper steel rails
        const cornerZ = L.pillarD * 0.48;
        makeStrutBetween(`bastion_rail_${sideTag}_f`,
            [bx - sgn * L.pillarW * 0.45, L.plinthH + 0.42 * S, cornerZ],
            [bx - sgn * L.pillarW * 0.41, L.plinthH + L.pillarH - 0.18 * S, cornerZ * 0.91],
            0.052 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }
    armorPlateGeo.dispose();

    // Right bastion front hazard decal
    const hazardDecalMat = makeCanvasDecal('mat_gate_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A2E34';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E0AE38';
        for (let i = -h; i < w + h; i += 48) {
            ctx.beginPath();
            ctx.moveTo(i, 0); ctx.lineTo(i + 24, 0); ctx.lineTo(i - 40, h); ctx.lineTo(i - 64, h);
            ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#22262C';
        ctx.fillRect(36, 96, w - 72, h - 192);
        ctx.strokeStyle = '#E0AE38';
        ctx.lineWidth = 10;
        ctx.strokeRect(42, 102, w - 84, h - 204);
        ctx.fillStyle = '#F2C14E';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DANGER', w * 0.5, h * 0.42, w - 120);
        ctx.fillStyle = '#E8E2D2';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('AUTHORIZED ONLY', w * 0.5, h * 0.62, w - 120);
    }, { width: 512, height: 512, roughness: 0.56, metalness: 0.12 });

    const rightSignPlate = makeMesh('right_bastion_sign_plate', makeRoundedBox(0.68 * S, 0.52 * S, 0.06 * S, 0.015 * S, 1, 2.5), matSteel);
    rightSignPlate.position.set(L.pillarX, L.plinthH + 2.55 * S, L.pillarD * 0.5 * 0.93 + 0.06 * S);
    animGroup.add(rightSignPlate);
    mountSurfaceDecal('right_bastion_warning_decal', rightSignPlate, hazardDecalMat, [0.58 * S, 0.42 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // Back-3/4 Details: Rear steel access ladder (left bastion) & recessed power box + conduit (right bastion)
    const ladZ = -(L.pillarD * 0.5 + 0.10 * S);
    const ladX = -L.pillarX;
    for (const dx of [-0.22 * S, 0.22 * S]) {
        makeStrutBetween(`rear_ladder_rail_${dx > 0 ? 'r' : 'l'}`,
            [ladX + dx, L.plinthH + 0.04 * S, ladZ],
            [ladX + dx, L.catwalkY + 0.28 * S, ladZ],
            0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
        );
    }
    for (let ri = 0; ri < 8; ri++) {
        const ry = L.plinthH + (0.42 + ri * 0.44) * S;
        makeStrutBetween(`rear_ladder_rung_${ri}`,
            [ladX - 0.22 * S, ry, ladZ], [ladX + 0.22 * S, ry, ladZ],
            0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
        );
    }
    for (const ry of [L.plinthH + 1.2 * S, L.plinthH + 2.7 * S]) {
        for (const dx of [-0.22 * S, 0.22 * S]) {
            makeStrutBetween(`rear_ladder_tie_${dx > 0 ? 'r' : 'l'}_${ry > 2 * S ? 'hi' : 'lo'}`,
                [ladX + dx, ry, ladZ], [ladX + dx, ry, -L.pillarD * 0.42],
                0.020 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }

    const powerBox = makeMesh('rear_power_box', makeRecessedPanel(0.56 * S, 0.72 * S, 0.24 * S, 0.06 * S, 0.08 * S, 0.015 * S, { face: '-z' }), matSteel);
    powerBox.position.set(L.pillarX, L.plinthH + 1.48 * S, -(L.pillarD * 0.5 + 0.08 * S));
    animGroup.add(powerBox);
    const powerLed = makeMesh('rear_power_led', makeRoundedBox(0.10 * S, 0.08 * S, 0.05 * S, 0.012 * S, 1, 2.5), matBeacon, false);
    powerLed.position.set(L.pillarX + 0.12 * S, L.plinthH + 1.66 * S, -(L.pillarD * 0.5 + 0.16 * S));
    animGroup.add(powerLed);
    const conduitGeo = makeTaperedTube([
        [L.pillarX, L.plinthH + 1.82 * S, -(L.pillarD * 0.5 + 0.06 * S)],
        [L.pillarX, L.plinthH + 2.85 * S, -(L.pillarD * 0.5 + 0.06 * S)],
        [L.pillarX - 0.35 * S, L.lintelY, -(L.lintelD * 0.45)]
    ], 0.032 * S, 12, 7);
    animGroup.add(makeMesh('rear_power_conduit', conduitGeo, matSteel));

    // 3. Overhead Gantry Bridge, Catwalk, Parapet & Main Compound Sign
    const gantryBeam = markNamedPart(makeMesh('gate_gantry_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW, L.lintelH, L.lintelD, 0.05 * S, 2, 2.45)), matSteel));
    gantryBeam.position.set(0, L.lintelY, 0);
    animGroup.add(gantryBeam);

    const catwalkDeck = makeMesh('gate_catwalk_deck', makeRoundedBox(L.lintelW + 0.16 * S, 0.10 * S, L.lintelD + 0.22 * S, 0.025 * S, 1, 2.5), matCorrugated);
    catwalkDeck.position.set(0, L.catwalkY, 0);
    animGroup.add(catwalkDeck);

    // Corner diagonal knee-braces supporting gantry under-span
    for (const sgn of [-1, 1]) {
        for (const sz of [-0.36 * S, 0.36 * S]) {
            makeStrutBetween(`gantry_knee_${sgn > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`,
                [sgn * (L.openW * 0.5 + 0.04 * S), L.lintelY - 0.82 * S, sz],
                [sgn * (L.openW * 0.5 - 0.62 * S), L.lintelY - 0.22 * S, sz],
                0.055 * S, matSteel, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }

    // Catwalk front & rear steel railings (vertical stanchions + top/mid rails bridged solidly to deck)
    const railH = 0.68 * S;
    const railSpanHalf = L.openW * 0.5 + 0.25 * S;
    for (const [rTag, sz] of [['f', 1], ['b', -1]]) {
        const rz = sz * (L.lintelD * 0.5 + 0.04 * S);
        for (const frac of [-1, -0.34, 0.34, 1]) {
            const px = frac * railSpanHalf;
            makeStrutBetween(`catwalk_post_${rTag}_${Math.round((frac + 1) * 10)}`,
                [px, L.catwalkY + 0.02 * S, rz], [px, L.catwalkY + railH, rz],
                0.028 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
            );
        }
        makeStrutBetween(`catwalk_toprail_${rTag}`, [-railSpanHalf, L.catwalkY + railH, rz], [railSpanHalf, L.catwalkY + railH, rz], 0.030 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`catwalk_midrail_${rTag}`, [-railSpanHalf, L.catwalkY + railH * 0.52, rz], [railSpanHalf, L.catwalkY + railH * 0.52, rz], 0.022 * S, matHazard, { parent: animGroup, embed: 0.02 * S });
    }

    // Main Gantry Overhead Signboard + 512x256 Decal
    const mainSignW = Math.min(L.openW * 0.92, 2.75 * S);
    const mainSignH = 0.78 * S;
    const mainSign = markNamedPart(makeMesh('gate_header_sign', bakeConvexEdgeHighlight(makeRoundedBox(mainSignW, mainSignH, 0.12 * S, 0.025 * S, 2, 2.5)), matCorrugated));
    mainSign.position.set(0, L.lintelY + 0.08 * S, L.lintelD * 0.5 + 0.08 * S);
    animGroup.add(mainSign);

    const headerSignDecal = makeCanvasDecal('mat_gate_header_sign', (ctx, w, h) => {
        ctx.fillStyle = '#38322E';
        ctx.fillRect(0, 0, w, h);
        // Subtle corrugated rib shading
        for (let x = 0; x < w; x += 24) {
            ctx.fillStyle = x % 48 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.12)';
            ctx.fillRect(x, 0, 12, h);
        }
        // Top & bottom hazard chevron strips
        ctx.fillStyle = '#D89E32';
        ctx.fillRect(0, 0, w, 30);
        ctx.fillRect(0, h - 30, w, 30);
        ctx.fillStyle = '#24262A';
        for (let x = -30; x < w + 30; x += 40) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 20, 0); ctx.lineTo(x + 6, 30); ctx.lineTo(x - 14, 30); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.moveTo(x, h - 30); ctx.lineTo(x + 20, h - 30); ctx.lineTo(x + 6, h); ctx.lineTo(x - 14, h); ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = '#C68C32';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 38, w - 28, h - 76);
        ctx.fillStyle = '#F2E6CE';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 07', w * 0.5, h * 0.44, w - 72);
        ctx.fillStyle = '#E6A83A';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('SCRAPHAVEN CHECKPOINT', w * 0.5, h * 0.72, w - 72);
    }, { width: 512, height: 256, roughness: 0.54, metalness: 0.14 });
    mountSurfaceDecal('gate_header_sign_decal', mainSign, headerSignDecal, [mainSignW - 0.10 * S, mainSignH - 0.10 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Twin Gantry Warning Beacon Lamps (front)
    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.05 * S],
        [L.rBeacon, 0.06 * S], [L.rBeacon * 0.92, 0.18 * S], [L.rBeacon * 0.55, 0.24 * S], [0, 0.26 * S]
    ], 12);
    const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.35, 0], [L.rBeacon * 1.35, 0.07 * S], [0, 0.07 * S]], 10);
    for (const [bTag, sgn] of [['l', -1], ['r', 1]]) {
        const bx = sgn * (mainSignW * 0.5 + 0.28 * S);
        const bz = L.lintelD * 0.5 + 0.24 * S;
        const by = L.lintelY + 0.18 * S;
        makeStrutBetween(`beacon_arm_${bTag}`, [bx, by, L.lintelD * 0.45], [bx, by, bz], 0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        const bBase = makeMesh(`beacon_base_${bTag}`, beaconBaseGeo, matSteel);
        bBase.position.set(bx, by, bz);
        const bGlow = makeMesh(`beacon_dome_${bTag}`, beaconDomeGeo, matBeacon, false);
        bGlow.position.set(bx, by + 0.05 * S, bz);
        animGroup.add(bBase, bGlow);
    }
    beaconDomeGeo.dispose();
    beaconBaseGeo.dispose();

    // 4. Articulated Double Scrap Gate Leaves (Zeroed door_l_pivot & door_r_pivot)
    const hingeKnuckleGeo = makeLatheProfile([[0, -0.09 * S], [0.065 * S, -0.09 * S], [0.065 * S, 0.09 * S], [0, 0.09 * S]], 10);
    const spikeGeo = makeLatheProfile([[0, 0], [L.rSpike, 0], [L.rSpike * 0.72, 0.12 * S], [0.008 * S, 0.30 * S], [0, 0.32 * S]], 8);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.openW * 0.5 + 0.02 * S, L.gateBaseY, 0], {
        role: 'gate_leaf_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-95, 15] }, defaultOpenRatio: openAmount
    }));
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -L.openAng, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.openW * 0.5 - 0.02 * S, L.gateBaseY, 0], {
        role: 'gate_leaf_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-15, 95] }, defaultOpenRatio: openAmount
    }));
    const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, L.openAng, 0] });

    const leafPanelMeshes = {};
    for (const [tag, host, dir] of [['l', doorLOffset, 1], ['r', doorROffset, -1]]) {
        const cx = dir * (L.leafW * 0.5);
        const cy = L.gateH * 0.5;

        // Solid scrap corrugated leaf core
        const panel = markNamedPart(makeMesh(`gate_leaf_panel_${tag}`, makeRoundedBox(L.leafW - 0.08 * S, L.gateH - 0.14 * S, L.leafThick * 0.72, 0.02 * S, 2, 2.5), tag === 'l' ? matCorrugated : matPlateAlt));
        panel.position.set(cx, cy, 0);
        host.add(panel);
        leafPanelMeshes[tag] = panel;

        // Heavy welded steel perimeter frame (stiles + top/mid/bottom rails)
        for (const [rName, rw, rh, rx, ry] of [
            ['top', L.leafW, 0.14 * S, cx, L.gateH - 0.07 * S],
            ['mid', L.leafW - 0.04 * S, 0.14 * S, cx, L.gateH * 0.46],
            ['bot', L.leafW, 0.16 * S, cx, 0.08 * S],
            ['hinge_stile', 0.13 * S, L.gateH, dir * 0.065 * S, cy],
            ['meet_stile', 0.13 * S, L.gateH, dir * (L.leafW - 0.065 * S), cy]
        ]) {
            const bar = makeMesh(`gate_leaf_${tag}_${rName}`, bakeConvexEdgeHighlight(makeRoundedBox(rw, rh, L.leafThick, 0.022 * S, 1, 2.5)), matSteel);
            bar.position.set(rx, ry, 0);
            host.add(bar);
        }

        // Front & back diagonal X-bracing struts
        for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
            const bz = sz * (L.leafThick * 0.48);
            makeStrutBetween(`gate_brace_${tag}_${fTag}_a`, [dir * 0.12 * S, 0.16 * S, bz], [dir * (L.leafW - 0.12 * S), L.gateH * 0.44, bz], 0.028 * S, matSteel, { parent: host, embed: 0.02 * S });
            makeStrutBetween(`gate_brace_${tag}_${fTag}_b`, [dir * 0.12 * S, L.gateH * 0.50, bz], [dir * (L.leafW - 0.12 * S), L.gateH - 0.14 * S, bz], 0.028 * S, matSteel, { parent: host, embed: 0.02 * S });
        }

        // Vertical corrugated scrap ribs on front & back
        const ribCount = 3;
        for (let i = 0; i < ribCount; i++) {
            const rx = dir * (0.28 * S + (i / Math.max(1, ribCount - 1)) * (L.leafW - 0.56 * S));
            const rib = makeMesh(`gate_rib_${tag}_${i}`, makeRoundedBox(0.065 * S, L.gateH - 0.26 * S, L.leafThick * 0.92, 0.015 * S, 1, 2.5), matHazard);
            rib.position.set(rx, cy, 0);
            host.add(rib);
        }

        // Heavy hinge knuckles physically bridging into bastion wall
        for (const hy of [0.45 * S, L.gateH - 0.45 * S]) {
            const kn = makeMesh(`gate_hinge_${tag}_${hy > S ? 'hi' : 'lo'}`, hingeKnuckleGeo, matSteel);
            kn.position.set(-dir * 0.02 * S, hy, 0);
            host.add(kn);
        }

        // Top defense spikes
        const spikeCount = 4;
        for (let si = 0; si < spikeCount; si++) {
            const sx = dir * (0.20 * S + (si / Math.max(1, spikeCount - 1)) * (L.leafW - 0.40 * S));
            const sp = makeMesh(`gate_spike_${tag}_${si}`, spikeGeo, matSteel);
            sp.position.set(sx, L.gateH - 0.02 * S, 0);
            sp.rotation.z = (rand() - 0.5) * 0.08;
            host.add(sp);
        }

        // Front latch bar & rivet accents
        const latch = makeMesh(`gate_latch_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.10 * S, 0.08 * S, 0.018 * S, 1, 2.5)), matHazard);
        latch.position.set(dir * (L.leafW - 0.22 * S), L.gateH * 0.46, L.leafThick * 0.5 + 0.03 * S);
        host.add(latch);
        for (const ry of [0.22 * S, L.gateH - 0.22 * S]) {
            const rv = makeMesh(`gate_rivet_${tag}_${ry > S ? 'hi' : 'lo'}`, rivetGeo, matSteel);
            rv.position.set(dir * (L.leafW - 0.12 * S), ry, L.leafThick * 0.5);
            rv.rotation.x = Math.PI * 0.5;
            host.add(rv);
        }
    }
    hingeKnuckleGeo.dispose();
    spikeGeo.dispose();
    rivetGeo.dispose();

    // 5. Ground Scatter Props (Clamped strictly inside plinth & clear of gate leaf sweep)
    // Left front: Rusted oil drum + stacked sandbag trio
    const drumX = -Math.min(L.pillarX + 0.15 * S, L.plinthW * 0.5 - L.rDrum - 0.14 * S);
    const drumZ = Math.min(L.pillarD * 0.5 + L.rDrum + 0.14 * S, L.plinthD * 0.5 - L.rDrum - 0.12 * S);
    const drumGeo = makeLatheProfile([
        [0, 0], [L.rDrum, 0], [L.rDrum, 0.22 * S], [L.rDrum * 1.07, 0.25 * S], [L.rDrum, 0.28 * S],
        [L.rDrum, 0.54 * S], [L.rDrum * 1.07, 0.57 * S], [L.rDrum, 0.60 * S],
        [L.rDrum, 0.84 * S], [L.rDrum * 1.05, 0.86 * S], [L.rDrum * 0.94, 0.86 * S], [0, 0.83 * S]
    ], 14);
    const oilDrum = markNamedPart(makeMesh('gate_oil_drum', drumGeo, matCorrugated));
    oilDrum.position.set(drumX, L.plinthH - 0.01 * S, drumZ);
    animGroup.add(oilDrum);

    const bagGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.45, scaleY: 0.58, scaleZ: 0.85, seed: 11 });
    for (const [bi, bx, by, bz, ry] of [
        [1, drumX + 0.44 * S, L.plinthH + 0.09 * S, drumZ + 0.04 * S, 0.18],
        [2, drumX + 0.48 * S, L.plinthH + 0.09 * S, drumZ - 0.24 * S, -0.14],
        [3, drumX + 0.46 * S, L.plinthH + 0.26 * S, drumZ - 0.10 * S, 0.08]
    ]) {
        const bag = makeMesh(`gate_sandbag_${bi}`, bagGeo, matSandbag);
        bag.position.set(bx, by, bz);
        bag.rotation.y = ry;
        animGroup.add(bag);
    }
    bagGeo.dispose();

    // Right front: Concrete Jersey barrier + salvaged leaning tire
    const barrierPts = [
        [-0.24 * S, 0], [0.24 * S, 0], [0.24 * S, 0.12 * S],
        [0.14 * S, 0.28 * S], [0.09 * S, 0.68 * S], [-0.09 * S, 0.68 * S],
        [-0.14 * S, 0.28 * S], [-0.24 * S, 0.12 * S]
    ];
    const barrierGeo = makeBeveledExtrude(barrierPts, 1.08 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const barrierX = Math.min(L.pillarX + 0.08 * S, L.plinthW * 0.5 - 0.62 * S);
    const barrierZ = Math.min(L.pillarD * 0.5 + 0.44 * S, L.plinthD * 0.5 - 0.34 * S);
    const jerseyBarrier = markNamedPart(makeMesh('gate_jersey_barrier', barrierGeo, matConcrete));
    jerseyBarrier.position.set(barrierX, L.plinthH - 0.01 * S, barrierZ);
    jerseyBarrier.rotation.y = -0.22;
    animGroup.add(jerseyBarrier);

    const tireGeo = makeLatheProfile([
        [0, -0.11 * S], [L.rTire * 0.52, -0.11 * S], [L.rTire * 0.62, -0.13 * S],
        [L.rTire * 0.96, -0.13 * S], [L.rTire, -0.07 * S], [L.rTire, 0.07 * S],
        [L.rTire * 0.96, 0.13 * S], [L.rTire * 0.62, 0.13 * S], [L.rTire * 0.52, 0.11 * S], [0, 0.11 * S]
    ], 14);
    const spareTire = makeMesh('gate_spare_tire', tireGeo, matRubber);
    spareTire.position.set(L.pillarX + L.pillarW * 0.44 + 0.18 * S, L.plinthH + L.rTire * 0.96, 0.22 * S);
    spareTire.rotation.set(0, 0, Math.PI * 0.5 - 0.22);
    animGroup.add(spareTire);

    // 6. Hero Asymmetry: Left Scrap Watchbox + Searchlight, Right Razor-Wire Crest & Skinned Pennant
    if (L.hasWatchtowerAndWire) {
        const wtX = -L.pillarX;
        const wtBaseY = L.plinthH + L.pillarH + 0.14 * S;
        const wtW = 1.48 * S, wtH = 1.42 * S, wtD = 1.48 * S;

        const watchbox = markNamedPart(makeMesh('gate_watchbox', makeRoundedBox(wtW, wtH, wtD, 0.05 * S, 2, 2.45, 0.94), matCorrugated));
        watchbox.position.set(wtX, wtBaseY + wtH * 0.5, 0);
        animGroup.add(watchbox);

        // Recessed front armored viewing slit + interior glow
        const slitFrame = makeMesh('watchbox_slit_frame', makeRecessedPanel(1.06 * S, 0.36 * S, 0.18 * S, 0.06 * S, 0.10 * S, 0.015 * S), matSteel);
        slitFrame.position.set(wtX, wtBaseY + wtH * 0.62, wtD * 0.5 * 0.95 + 0.02 * S);
        const slitGlow = makeMesh('watchbox_slit_glow', makeRoundedBox(0.88 * S, 0.20 * S, 0.04 * S, 0.008 * S, 1, 2.5), matBeacon, false);
        slitGlow.position.set(wtX, wtBaseY + wtH * 0.62, wtD * 0.5 * 0.95 + 0.04 * S);
        animGroup.add(slitFrame, slitGlow);

        // Slanted corrugated shed roof + overhanging visor eaves
        const wtRoof = makeMesh('watchbox_roof', bakeConvexEdgeHighlight(makeRoundedBox(wtW + 0.44 * S, 0.13 * S, wtD + 0.54 * S, 0.03 * S, 2, 2.45)), matPlateAlt);
        wtRoof.position.set(wtX, wtBaseY + wtH + 0.08 * S, 0.05 * S);
        wtRoof.rotation.x = 0.14;
        animGroup.add(wtRoof);

        // Rooftop searchlight housing on yoke
        const slY = wtBaseY + wtH + 0.32 * S;
        const slX = wtX + 0.34 * S;
        const slZ = 0.32 * S;
        makeStrutBetween('searchlight_post', [slX, wtBaseY + wtH + 0.06 * S, slZ], [slX, slY, slZ], 0.038 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        const slBodyGeo = makeLatheProfile([
            [0, -0.18 * S], [0.11 * S, -0.18 * S], [0.15 * S, -0.06 * S],
            [0.18 * S, 0.14 * S], [0.16 * S, 0.16 * S], [0, 0.16 * S]
        ], 12);
        const slBody = markNamedPart(makeMesh('watchbox_searchlight', slBodyGeo, matSteel));
        slBody.position.set(slX, slY + 0.06 * S, slZ);
        slBody.rotation.set(Math.PI * 0.5 + 0.26, 0.24, 0);
        const slLens = makeMesh('watchbox_searchlight_lens', makeRoundedBox(0.24 * S, 0.24 * S, 0.04 * S, 0.06 * S, 1, 2.5), matBeacon, false);
        slLens.position.set(slX + 0.04 * S, slY + 0.01 * S, slZ + 0.16 * S);
        slLens.rotation.set(0.26, 0.24, 0);
        animGroup.add(slBody, slLens);

        // Coiled Razor Wire Crest on Right Bastion + Right Gantry Parapet
        const wireStartX = 0.18 * S;
        const wireEndX = L.pillarX + L.pillarW * 0.38;
        const wireY = L.catwalkY + railH + 0.16 * S;
        const wireZ = L.lintelD * 0.5 + 0.04 * S;
        for (let wi = 0; wi < 4; wi++) {
            const wx = wireStartX + (wi / 3) * (wireEndX - wireStartX);
            makeStrutBetween(`wire_stake_${wi}`, [wx, L.catwalkY + 0.04 * S, wireZ], [wx, wireY + 0.16 * S, wireZ + 0.12 * S], 0.022 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        }
        const coilPts = [];
        const coilSamples = 36;
        const coilR = 0.16 * S;
        for (let ci = 0; ci <= coilSamples; ci++) {
            const u = ci / coilSamples;
            const ang = u * Math.PI * 2 * 5.5;
            coilPts.push([
                wireStartX + u * (wireEndX - wireStartX),
                wireY + Math.sin(ang) * coilR,
                wireZ + 0.08 * S + Math.cos(ang) * coilR
            ]);
        }
        const wireCoil = markNamedPart(makeMesh('gate_razor_wire', makeTaperedTube(coilPts, 0.018 * S, 40, 6), matSteel));
        animGroup.add(wireCoil);

        // Salvaged Flagpole + Skinned Wasteland Pennant on Right Bastion
        const poleBaseX = L.pillarX + 0.24 * S;
        const poleBaseY = L.plinthH + L.pillarH + 0.10 * S;
        const poleTopY = poleBaseY + 2.05 * S;
        makeStrutBetween('gate_flagpole', [poleBaseX, poleBaseY, -0.18 * S], [poleBaseX + 0.10 * S, poleTopY, -0.18 * S], L.rPole, matSteel, { parent: animGroup, embed: 0.08 * S });

        const bannerPivot = markNamedPart(makeBonePivot('banner_pivot', animGroup, [poleBaseX + 0.12 * S, poleTopY - 0.12 * S, -0.18 * S], {
            role: 'cloth_banner', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-35, 35], z: [-18, 18] }
        }));
        const bannerGeo = makeSubdividedSheet(0.92 * S, 0.54 * S, 0.022 * S, {
            segX: 10, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.62,
            curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        bannerGeo.rotateZ(-Math.PI * 0.5);
        const bannerRig = bindAutoSkinByAxis('gate_pennant_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'banner', axis: 'x', pinRoot: true, parent: bannerPivot, shadow: true
        });
        if (bannerRig && bannerRig.mesh) bannerRig.mesh.receiveShadow = false;
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.catwalkY + 0.08 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [L.pillarX, L.plinthH + 1.90 * S, L.pillarD * 0.5 + 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(bastionMeshes.l, { name: 'col_bastion_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bastionMeshes.r, { name: 'col_bastion_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(gantryBeam, { name: 'col_gantry_top', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(leafPanelMeshes.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: doorLOffset, layer: 'architecture' });
    addAutoCollider(leafPanelMeshes.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: doorROffset, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
// Asset: barred_iron_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m modular double-leaf barred iron gate with stone piers, overhead wrought-iron arch & articulated hinges.
// Grid-locked 2.000m width (x in [-1.0, +1.0]), hinge_mechanism rig, 4-view polished vinyl_chibi proportions.

export const meta = {
    id: 'barred_iron_gate',
    name: 'Barred Iron Gate',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['gate', 'iron', 'fence', 'modular', 'boundary', 'medieval', 'estate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'verdigris_estate', 'dungeon_rust'] },
        gateHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        barCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        finialStyle: { type: 'select', group: 'structure', default: 'spearhead', options: ['spearhead', 'arch_scroll', 'flat_cap'] },
        hasPostLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Forged Estate Gate',
            values: { colorway: 'forged_iron', gateHeight: 2.6, barCount: 4, finialStyle: 'spearhead', hasPostLanterns: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Gate',
            values: { colorway: 'forged_iron', gateHeight: 2.2, barCount: 3, finialStyle: 'flat_cap', hasPostLanterns: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Verdigris Open Gate',
            values: { colorway: 'verdigris_estate', gateHeight: 3.0, barCount: 5, finialStyle: 'arch_scroll', hasPostLanterns: true, openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Gate',
            values: { colorway: 'forged_iron', gateHeight: 2.8, barCount: 4, finialStyle: 'spearhead', hasPostLanterns: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rusted Dungeon Gate',
            values: { colorway: 'dungeon_rust', gateHeight: 2.8, barCount: 3, finialStyle: 'arch_scroll', hasPostLanterns: false, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['iron_picket_fence_section', 'stone_gatehouse_corner_pillar', 'wrought_iron_wall_lantern', 'heavy_iron_padlock_chain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'verdigris_estate', 'dungeon_rust'], 'forged_iron');
    const gateHeight = clamp(options.gateHeight, 2.2, 3.0, 2.6);
    const barCount = clampInt(options.barCount, 3, 5, 4);
    const finialStyle = pick(options.finialStyle, ['spearhead', 'arch_scroll', 'flat_cap'], 'spearhead');
    const hasPostLanterns = options.hasPostLanterns !== undefined ? Boolean(options.hasPostLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, gateHeight, barCount, finialStyle, hasPostLanterns, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        forged_iron: {
            stone: '#7A828E', trimStone: '#5B626E', iron: '#353C46',
            brass: '#D4A24C', glass: '#9AD4F2', glow: '#FF9E2C', plaqueBg: '#2C313A'
        },
        verdigris_estate: {
            stone: '#9BA09B', trimStone: '#6E7873', iron: '#3B524E',
            brass: '#C9A458', glass: '#B0E0E6', glow: '#FFD07A', plaqueBg: '#2E403C'
        },
        dungeon_rust: {
            stone: '#66635E', trimStone: '#4B4742', iron: '#4A3A34',
            brass: '#B37A3E', glass: '#8CA8B8', glow: '#FF7B29', plaqueBg: '#332A26'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_iron;

    const L = strictLayout({
        totalW: 2.0,
        pierW: 0.34,
        pierD: 0.34,
        plinthH: 0.28,
        capH: 0.14,
        pierH: gateHeight - 0.18,
        openingW: 1.32,
        curbH: 0.055,
        leafGapCenter: 0.036,
        hingeInset: 0.036,
        leafBotY: 0.095,
        leafH: gateHeight - 0.56,
        stileW: 0.052,
        stileD: 0.052,
        railH: 0.054,
        railD: 0.044,
        kickPanelH: 0.36,
        rBar: 0.014,
        rPin: 0.018,
        rRivet: 0.011,
        rRing: 0.046,
        archRise: 0.34,
        lanternH: 0.34,
        smooth: clamp(roleProfile.smoothness, 2.3, 2.65, 2.5)
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, gateHeight + 0.4]
    });
    const matTrimStone = makeMat('mat_gate_trim_stone', 'stone_mineral', {
        color: pal.trimStone, roughness: 0.84, metalness: 0.04, aoYRange: [0, gateHeight + 0.4]
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_gate_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_gate_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GATE IV', w * 0.5, h * 0.48, w - 76);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('WARDEN KEEP', w * 0.5, h * 0.74, w - 76);
    }, { width: 256, height: 192, roughness: 0.36, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_trim_stone) matByName.mat_gate_trim_stone.color.set(p.trimStone);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
        if (matByName.mat_gate_lantern_glow) {
            matByName.mat_gate_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_gate_lantern_glow, p.glow, 0.28);
            setNightEmissive(matByName.mat_gate_lantern_glow, p.glow, 1.65);
        }
    });

    // 1. Ground Threshold Curb (strictly between inner pier faces, zero coplanar overlap)
    const curbMesh = markNamedPart(makeMesh(
        'gate_threshold_curb',
        makeRoundedBox(L.openingW, L.curbH, L.pierD - 0.04, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrimStone
    ));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);

    const stopBlock = makeMesh(
        'gate_center_stop',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.045, 0.09, 0.008, 1, 2.5)),
        matIron
    );
    stopBlock.position.set(0, L.curbH + 0.018, -0.02);
    animGroup.add(stopBlock);

    // 2. Left & Right Stone Gate Piers (mating plinth faces flush at x = +-1.000, caps strictly <= 0.996)
    const pierCenterX = L.totalW * 0.5 - L.pierW * 0.5;
    const shaftH = L.pierH - L.plinthH - L.capH;
    const plinthGeo = makeRoundedBox(L.pierW, L.plinthH, L.pierD + 0.04, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const shaftGeo = makeRoundedBox(L.pierW - 0.024, shaftH, L.pierD - 0.01, 0.012, { segments: 1, smoothness: L.smooth });
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.008, L.capH, L.pierD + 0.05, 0.014, 1, L.smooth));
    const bandGeo = makeRoundedBox(L.pierW - 0.014, 0.06, L.pierD + 0.02, 0.010, 1, L.smooth);
    const ashlarGeo = makeRoundedBox(0.14, 0.09, 0.018, 0.006, 1, 2.4);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 6, 5);
    const pierMeshes = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * pierCenterX;

        const plinth = markNamedPart(makeMesh(`gate_pier_plinth_${tag}`, plinthGeo, matTrimStone));
        plinth.position.set(px, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const shaft = markNamedPart(makeMesh(`gate_pier_shaft_${tag}`, shaftGeo, matStone));
        shaft.position.set(px, L.plinthH + shaftH * 0.5, 0);
        animGroup.add(shaft);
        pierMeshes[tag] = shaft;

        const midBand = makeMesh(`gate_pier_band_${tag}`, bandGeo, matTrimStone);
        midBand.position.set(px, L.plinthH + shaftH * 0.52, 0);
        animGroup.add(midBand);

        const cap = markNamedPart(makeMesh(`gate_pier_cap_${tag}`, capGeo, matTrimStone));
        cap.position.set(px, L.pierH - L.capH * 0.5, 0);
        animGroup.add(cap);

        // Front & back subtle ashlar relief stones for 4-view detail
        const ashlarPos = [
            [px - sgn * 0.04, L.plinthH + shaftH * 0.24, (L.pierD - 0.01) * 0.5 + 0.006],
            [px + sgn * 0.03, L.plinthH + shaftH * 0.78, (L.pierD - 0.01) * 0.5 + 0.006],
            [px + sgn * 0.02, L.plinthH + shaftH * 0.34, -(L.pierD - 0.01) * 0.5 - 0.006],
            [px - sgn * 0.03, L.plinthH + shaftH * 0.72, -(L.pierD - 0.01) * 0.5 - 0.006]
        ];
        for (let i = 0; i < ashlarPos.length; i++) {
            const st = makeMesh(`gate_ashlar_${tag}_${i + 1}`, ashlarGeo, matTrimStone);
            st.position.set(ashlarPos[i][0], ashlarPos[i][1], ashlarPos[i][2]);
            st.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(st);
        }

        // Pier top: either wrought-iron post lantern or stone pyramid finial
        if (hasPostLanterns) {
            const basePed = makeMesh(
                `lantern_pedestal_${tag}`,
                makeLatheProfile([[0, 0], [0.085, 0], [0.075, 0.03], [0.042, 0.055], [0.042, 0.09], [0.068, 0.105], [0, 0.105]], 8),
                matIron
            );
            basePed.position.set(px, L.pierH - 0.01, 0);
            animGroup.add(basePed);

            const lanternBotY = L.pierH + 0.095;
            const cageH = 0.20;
            const glassBox = makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.115, cageH, 0.115, 0.008, 1, 2.4), matGlass, false);
            glassBox.position.set(px, lanternBotY + cageH * 0.5, 0);
            animGroup.add(glassBox);

            const coreFlame = makeMesh(`lantern_core_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.038, 0)), matGlow, false);
            coreFlame.position.set(px, lanternBotY + cageH * 0.48, 0);
            animGroup.add(coreFlame);

            const postBarGeo = makeRoundedBox(0.016, cageH + 0.02, 0.016, 0.004, 1, 2.5);
            for (const cx of [-0.062, 0.062]) {
                for (const cz of [-0.062, 0.062]) {
                    const postBar = makeMesh(`lantern_rib_${tag}_${cx > 0 ? 'p' : 'n'}${cz > 0 ? 'p' : 'n'}`, postBarGeo, matIron);
                    postBar.position.set(px + cx, lanternBotY + cageH * 0.5, cz);
                    animGroup.add(postBar);
                }
            }
            postBarGeo.dispose();

            const roofCap = makeMesh(
                `lantern_roof_${tag}`,
                bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.115, 0], [0.095, 0.035], [0.038, 0.105], [0.024, 0.13], [0, 0.165]], 4)),
                matIron
            );
            roofCap.position.set(px, lanternBotY + cageH - 0.006, 0);
            roofCap.rotation.y = Math.PI * 0.25;
            animGroup.add(roofCap);

            const finialBall = makeMesh(`lantern_finial_${tag}`, new THREE.SphereGeometry(0.022, 8, 6), matBrass);
            finialBall.position.set(px, lanternBotY + cageH + 0.16, 0);
            animGroup.add(finialBall);
        } else {
            const pyrCap = makeMesh(
                `pier_finial_${tag}`,
                bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.15, 0], [0.13, 0.04], [0.055, 0.11], [0.028, 0.135], [0, 0.15]], 4)),
                matTrimStone
            );
            pyrCap.position.set(px, L.pierH - 0.008, 0);
            pyrCap.rotation.y = Math.PI * 0.25;
            animGroup.add(pyrCap);

            const capOrb = makeMesh(`pier_finial_orb_${tag}`, new THREE.SphereGeometry(0.032, 8, 6), matBrass);
            capOrb.position.set(px, L.pierH + 0.145, 0);
            animGroup.add(capOrb);
        }

        // Embedded forged iron hinge wall-plates & pintle pins on inner pier face
        const innerPierX = sgn * (L.openingW * 0.5);
        for (const [hi, hy] of [[1, L.leafBotY + 0.28], [2, L.leafBotY + L.leafH - 0.26]]) {
            const plate = makeMesh(`hinge_wall_plate_${tag}_${hi}`, makeRoundedBox(0.032, 0.14, 0.09, 0.006, 1, 2.5), matIron);
            plate.position.set(innerPierX + sgn * 0.004, hy, 0);
            animGroup.add(plate);

            const pin = makeMesh(`hinge_pintle_${tag}_${hi}`, new THREE.CylinderGeometry(L.rPin, L.rPin, 0.095, 8), matBrass);
            pin.position.set(innerPierX - sgn * L.hingeInset, hy, 0);
            animGroup.add(pin);

            const neck = makeMesh(`hinge_neck_${tag}_${hi}`, makeRoundedBox(L.hingeInset + 0.02, 0.036, 0.036, 0.005, 1, 2.4), matIron);
            neck.position.set(innerPierX - sgn * (L.hingeInset * 0.5), hy, 0);
            animGroup.add(neck);
        }
    }
    plinthGeo.dispose();
    shaftGeo.dispose();
    capGeo.dispose();
    bandGeo.dispose();
    ashlarGeo.dispose();

    // Mount estate plaque decal on left pier front face
    const plaqueHost = makeMesh('gate_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.16, 0.022, 0.006, 1, 2.5)), matIron);
    plaqueHost.position.set(-pierCenterX, L.plinthH + shaftH * 0.68, (L.pierD - 0.01) * 0.5 + 0.008);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('gate_plaque_face', plaqueHost, matPlaque, [0.185, 0.138], {
        face: '+z', surfaceOffset: 0.004, conformToSurface: false
    });

    // 3. Overhead Wrought-Iron Arch Header (clears gate leaves cleanly)
    const archBaseY = L.pierH - 0.26;
    const archSpanX = L.openingW * 0.5 + 0.03;
    const archPtsLow = [];
    const archPtsHigh = [];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const x = -archSpanX + u * (archSpanX * 2);
        const bulge = Math.sin(u * Math.PI);
        archPtsLow.push([x, archBaseY + bulge * (L.archRise * 0.72), 0]);
        archPtsHigh.push([x, archBaseY + 0.13 + bulge * L.archRise, 0]);
    }
    const archLow = markNamedPart(makeMesh('gate_arch_lower', makeTaperedTube(archPtsLow, 0.024, 14, 6, { profile: 'rect', aspect: 1.15 }), matIron));
    const archHigh = markNamedPart(makeMesh('gate_arch_upper', makeTaperedTube(archPtsHigh, 0.026, 14, 6, { profile: 'rect', aspect: 1.15 }), matIron));
    animGroup.add(archLow, archHigh);

    const archRungGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.16, 6);
    for (let i = 1; i <= 7; i++) {
        const u = i / 8;
        const x = -archSpanX + u * (archSpanX * 2);
        const bulge = Math.sin(u * Math.PI);
        const yMid = archBaseY + 0.065 + bulge * (L.archRise * 0.86);
        const rung = makeMesh(`gate_arch_rung_${i}`, archRungGeo, matIron);
        rung.position.set(x, yMid, 0);
        animGroup.add(rung);
    }
    archRungGeo.dispose();

    const crestMedallion = markNamedPart(makeMesh(
        'gate_arch_crest',
        bakeConvexEdgeHighlight(makeLatheProfile([[0, -0.028], [0.095, -0.028], [0.11, 0], [0.095, 0.028], [0, 0.028]], 12)),
        matBrass
    ));
    crestMedallion.rotation.x = Math.PI * 0.5;
    crestMedallion.position.set(0, archBaseY + 0.09 + L.archRise * 0.86, 0);
    animGroup.add(crestMedallion);

    const crestSpike = makeMesh(
        'gate_arch_spire',
        bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0.18], [0.042, 0.04], [0.018, 0], [-0.018, 0], [-0.042, 0.04]], 0.028, 0.005, { axis: 'z' })),
        matIron
    );
    crestSpike.position.set(0, archBaseY + 0.15 + L.archRise, 0);
    animGroup.add(crestSpike);

    // 4. Shared Finial Geometries for Gate Bars
    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0.15], [0.032, 0.045], [0.014, 0], [-0.014, 0], [-0.032, 0.045]],
        0.022, 0.004, { axis: 'z' }
    ));
    const flatCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.036, 0.044, 0.006, 1, 2.4));
    const collarGeo = new THREE.CylinderGeometry(0.021, 0.021, 0.024, 8);
    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, L.leafH - 0.18, 8);

    // 5. Double Articulated Swinging Gate Leaves (door_l_pivot at -X, door_r_pivot at +X)
    const leafW = (L.openingW - 2 * L.hingeInset - L.leafGapCenter) * 0.5;
    const hingeX = L.openingW * 0.5 - L.hingeInset;
    const leafOpenHosts = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const dirIn = -sgn; // +1 for left leaf (-X -> 0), -1 for right leaf (+X -> 0)
        const limitsY = sgn < 0 ? [-105, 0] : [0, 105];
        const previewYaw = sgn < 0 ? -openAmount * 1.45 : openAmount * 1.45;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * hingeX, 0, 0], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, previewYaw, 0] });
        leafOpenHosts[tag] = doorOff;

        // Outer hinge stile & inner meeting stile
        const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.leafH, L.stileD, 0.008, 1, 2.6));
        const stileOuter = markNamedPart(makeMesh(`leaf_${tag}_stile_outer`, stileGeo, matIron));
        stileOuter.position.set(dirIn * (L.stileW * 0.5), L.leafBotY + L.leafH * 0.5, 0);
        doorOff.add(stileOuter);

        const stileInner = makeMesh(`leaf_${tag}_stile_inner`, stileGeo, matIron);
        stileInner.position.set(dirIn * (leafW - L.stileW * 0.5), L.leafBotY + L.leafH * 0.5, 0);
        doorOff.add(stileInner);
        stileGeo.dispose();

        // 3 Horizontal Rails (bottom, mid lock rail, top rail — cleanly sized between stiles)
        const innerSpanW = leafW - L.stileW * 1.8;
        const railGeo = makeRoundedBox(innerSpanW, L.railH, L.railD, 0.007, 1, 2.5);
        const railYs = [L.leafBotY + 0.04, L.leafBotY + L.kickPanelH + 0.06, L.leafBotY + L.leafH - 0.14];
        for (let ri = 0; ri < railYs.length; ri++) {
            const rail = makeMesh(`leaf_${tag}_rail_${ri + 1}`, railGeo, matIron);
            rail.position.set(dirIn * (leafW * 0.5), railYs[ri], 0);
            doorOff.add(rail);
        }
        railGeo.dispose();

        // Recessed forged-iron kick plate panel with chunky brass rivets (front & back)
        const kickMesh = markNamedPart(makeMesh(
            `leaf_${tag}_kick_plate`,
            makeRecessedPanel(innerSpanW - 0.01, L.kickPanelH - 0.02, 0.036, 0.032, 0.010, 0.005),
            matIron
        ));
        kickMesh.position.set(dirIn * (leafW * 0.5), L.leafBotY + 0.04 + L.kickPanelH * 0.5, 0);
        doorOff.add(kickMesh);

        for (const rxFrac of [0.22, 0.5, 0.78]) {
            for (const rzSgn of [-1, 1]) {
                const riv = makeMesh(`leaf_${tag}_rivet_${Math.round(rxFrac * 10)}_${rzSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(dirIn * (leafW * rxFrac), L.leafBotY + L.kickPanelH + 0.06, rzSgn * (L.railD * 0.5 + 0.003));
                doorOff.add(riv);
            }
        }

        // Hinged iron strap collars wrapping hinge pintle onto stile
        for (const [hi, hy] of [[1, L.leafBotY + 0.28], [2, L.leafBotY + L.leafH - 0.26]]) {
            const strap = makeMesh(`leaf_${tag}_hinge_strap_${hi}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.048, L.stileD + 0.016, 0.006, 1, 2.5)), matIron);
            strap.position.set(dirIn * 0.062, hy, 0);
            doorOff.add(strap);
        }

        // Vertical forged iron bars + finials (spearhead / arch_scroll / flat_cap)
        const barSpanStart = L.stileW + 0.045;
        const barSpanEnd = leafW - L.stileW - 0.045;
        const barTopY = L.leafBotY + L.leafH + 0.02;
        for (let bi = 0; bi < barCount; bi++) {
            const u = barCount === 1 ? 0.5 : bi / (barCount - 1);
            const bx = dirIn * (barSpanStart + u * (barSpanEnd - barSpanStart));
            const bar = makeMesh(`leaf_${tag}_bar_${bi + 1}`, barGeo, matIron);
            bar.position.set(bx, L.leafBotY + L.leafH * 0.5 + 0.04, 0);
            doorOff.add(bar);

            const collar = makeMesh(`leaf_${tag}_collar_${bi + 1}`, collarGeo, matBrass);
            collar.position.set(bx, barTopY - 0.04, 0);
            doorOff.add(collar);

            if (finialStyle === 'flat_cap') {
                const fCap = makeMesh(`leaf_${tag}_finial_${bi + 1}`, flatCapGeo, matIron);
                fCap.position.set(bx, barTopY + 0.01, 0);
                doorOff.add(fCap);
            } else {
                const spear = makeMesh(`leaf_${tag}_finial_${bi + 1}`, spearGeo, matIron);
                spear.position.set(bx, barTopY - 0.01, 0);
                doorOff.add(spear);
            }
        }

        // Ornamental wrought-iron S-scroll filigree when finialStyle === 'arch_scroll'
        if (finialStyle === 'arch_scroll') {
            const scrollYMid = L.leafBotY + L.leafH - 0.34;
            const scrollPts = [
                [dirIn * (L.stileW + 0.02), scrollYMid - 0.10, 0],
                [dirIn * (leafW * 0.30), scrollYMid + 0.11, 0],
                [dirIn * (leafW * 0.50), scrollYMid, 0],
                [dirIn * (leafW * 0.70), scrollYMid - 0.11, 0],
                [dirIn * (leafW - L.stileW - 0.02), scrollYMid + 0.10, 0]
            ];
            const scrollMesh = markNamedPart(makeMesh(`leaf_${tag}_scrollwork`, makeTaperedTube(scrollPts, 0.013, 12, 6, { profile: 'rect' }), matBrass));
            doorOff.add(scrollMesh);
        }

        // Front & back forged iron ring handles on both leaves
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.011, 6, 12);
        const escGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.016, 8);
        const handleX = dirIn * (leafW - L.stileW - 0.035);
        const handleY = L.leafBotY + L.leafH * 0.46;
        for (const rzSgn of [-1, 1]) {
            const esc = makeMesh(`leaf_${tag}_esc_${rzSgn > 0 ? 'f' : 'b'}`, escGeo, matBrass);
            esc.rotation.x = Math.PI * 0.5;
            esc.position.set(handleX, handleY + 0.035, rzSgn * (L.stileD * 0.5 + 0.004));
            doorOff.add(esc);

            const ring = makeMesh(`leaf_${tag}_ring_${rzSgn > 0 ? 'f' : 'b'}`, ringGeo, matIron);
            ring.position.set(handleX, handleY, rzSgn * (L.stileD * 0.5 + 0.016));
            doorOff.add(ring);
        }
        ringGeo.dispose();
        escGeo.dispose();

        // Heavy lock housing & brass padlock on right leaf meeting stile
        if (tag === 'r') {
            const lockBox = markNamedPart(makeMesh(
                'gate_lock_housing',
                bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.16, L.stileD + 0.028, 0.010, 1, 2.5)),
                matIron
            ));
            lockBox.position.set(dirIn * (leafW - 0.055), handleY + 0.02, 0);
            doorOff.add(lockBox);

            const padlockBody = markNamedPart(makeMesh(
                'gate_brass_padlock',
                bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.082, 0.036, 0.010, 1, 2.4)),
                matBrass
            ));
            padlockBody.position.set(dirIn * (leafW - 0.015), handleY - 0.03, L.stileD * 0.5 + 0.026);
            doorOff.add(padlockBody);

            const shackle = makeMesh('gate_padlock_shackle', new THREE.TorusGeometry(0.024, 0.007, 6, 10, Math.PI), matIron);
            shackle.position.set(dirIn * (leafW - 0.015), handleY + 0.012, L.stileD * 0.5 + 0.026);
            doorOff.add(shackle);
        }
    }

    spearGeo.dispose();
    flatCapGeo.dispose();
    collarGeo.dispose();
    barGeo.dispose();
    rivetGeo.dispose();

    // 6. Standard Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 0.24], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(leafOpenHosts.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: leafOpenHosts.l, layer: 'architecture' });
    addAutoCollider(leafOpenHosts.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: leafOpenHosts.r, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
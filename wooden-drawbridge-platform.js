// Asset: wooden_drawbridge_platform | Pack: platformer | OpenPoly3D V1.0 Recipe
// Modular 2.0m-grid hinged wooden drawbridge platform with stone abutment, twin timber winch posts, dynamic lifting chains, and lantern sconces.
// Rig: hinge_mechanism (lid_pivot -X drawbridge lift + winch_pivot rotary crank) | Zeroed rest pose | 2.000m flush X mating seams.

export const meta = {
    id: 'wooden_drawbridge_platform',
    name: 'Wooden Drawbridge Platform',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'drawbridge_hinge', 'walkable_platform', 'winch_mechanism'],
    sceneTags: ['platformer', 'drawbridge', 'wooden', 'bridge', 'modular', 'medieval', 'mechanism'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_keep', options: ['oak_keep', 'mossy_timber', 'obsidian_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLength: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.8, step: 0.2 },
        postHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        hasWinchLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Oak Keep Drawbridge',
            values: { colorway: 'oak_keep', accentColor: '', deckLength: 2.2, postHeight: 2.0, hasWinchLanterns: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Footbridge',
            values: { colorway: 'oak_keep', accentColor: '', deckLength: 1.8, postHeight: 1.6, hasWinchLanterns: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Raised Keep Bridge',
            values: { colorway: 'oak_keep', accentColor: '', deckLength: 2.8, postHeight: 2.4, hasWinchLanterns: true, openAmount: 0.6, nightMode: false }
        },
        night_or_state: {
            label: 'Citadel Night Watch',
            values: { colorway: 'obsidian_citadel', accentColor: '#FF9E2C', deckLength: 2.2, postHeight: 2.2, hasWinchLanterns: true, openAmount: 0.2, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Raised Ruin Bridge',
            values: { colorway: 'mossy_timber', accentColor: '#3FB950', deckLength: 2.4, postHeight: 1.8, hasWinchLanterns: false, openAmount: 0.8, nightMode: false }
        }
    },
    relatedAssets: ['stone_castle_gate_wall', 'wooden_suspension_bridge', 'iron_spike_trap_floor', 'medieval_crank_lever'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_keep', 'mossy_timber', 'obsidian_citadel'], 'oak_keep');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 1.8, 2.8, 2.2);
    const postHeight = clamp(options.postHeight, 1.6, 2.4, 2.0);
    const hasWinchLanterns = options.hasWinchLanterns !== undefined ? Boolean(options.hasWinchLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckLength, postHeight, hasWinchLanterns, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oak_keep: {
            stone: '#7A828E', stoneDark: '#555D68',
            wood: '#9C6B3F', woodAlt: '#8B5D34', woodDark: '#634022',
            iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C'
        },
        mossy_timber: {
            stone: '#66756A', stoneDark: '#47544B',
            wood: '#7E5E3E', woodAlt: '#6D5135', woodDark: '#4B3623',
            iron: '#343B3E', brass: '#B89B54', glow: '#3FB950'
        },
        obsidian_citadel: {
            stone: '#4B505C', stoneDark: '#31353F',
            wood: '#6E4C36', woodAlt: '#5D3F2C', woodDark: '#3E291C',
            iron: '#2B303A', brass: '#C99642', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_keep;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        gridW: 2.0,
        abutH: 0.42,
        abutD: 0.64,
        abutZ: -0.30,
        abutFrontZ: 0.02,
        deckW: 1.36,
        deckLength,
        deckY: 0.42,
        hingeY: 0.38,
        hingeZ: 0.02,
        postH: postHeight,
        postX: 0.84,
        postZ: -0.18,
        postW: 0.22,
        plinthH: 0.44,
        plankThick: 0.056,
        openAngle: -openAmount * 1.25
    });

    const matStone = makeMat('mat_db_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.postH], weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_db_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.85, metalness: 0.03, aoYRange: [0, L.postH], weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_db_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodAlt = makeMat('mat_db_wood_alt', 'wood_natural', {
        color: pal.woodAlt, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_db_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_db_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_db_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLanternGlow = makeMat('mat_db_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDeckDecal = makeCanvasDecal('mat_db_deck_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.72);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.82, h * 0.72);
        ctx.stroke();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.82);
        ctx.lineTo(w * 0.50, h * 0.48);
        ctx.lineTo(w * 0.72, h * 0.82);
        ctx.stroke();
    }, { size: 256, roughness: 0.72, metalness: 0.08, polygonOffset: true });

    const matCrestDecal = makeCanvasDecal('mat_db_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.woodDark,
            primaryColor: pal.brass,
            accentColor: '#C93B4B',
            transparentBg: true
        });
    }, { size: 256, roughness: 0.45, metalness: 0.25, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_keep;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_db_stone) matByName.mat_db_stone.color.set(p.stone);
        if (matByName.mat_db_stone_dark) matByName.mat_db_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_db_wood) matByName.mat_db_wood.color.set(p.wood);
        if (matByName.mat_db_wood_alt) matByName.mat_db_wood_alt.color.set(p.woodAlt);
        if (matByName.mat_db_wood_dark) matByName.mat_db_wood_dark.color.set(p.woodDark);
        if (matByName.mat_db_iron) matByName.mat_db_iron.color.set(p.iron);
        if (matByName.mat_db_brass) matByName.mat_db_brass.color.set(p.brass);
        if (matByName.mat_db_glow) {
            matByName.mat_db_glow.color.set(g);
            setDayEmissive(matByName.mat_db_glow, g, 0.30);
            setNightEmissive(matByName.mat_db_glow, g, 1.55);
        }
    });

    // 1. Primary Stone Abutment Base (exact 2.000m flush X mating seams)
    const abutmentBase = markNamedPart(makeMesh(
        'abutment_base',
        makeRoundedBox(L.gridW, L.abutH, L.abutD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    abutmentBase.position.set(0, L.abutH * 0.5, L.abutZ);
    animGroup.add(abutmentBase);

    const abutmentDado = makeMesh(
        'abutment_dado',
        makeRoundedBox(L.gridW, 0.13, L.abutD + 0.04, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStoneDark
    );
    abutmentDado.position.set(0, 0.065, L.abutZ);
    animGroup.add(abutmentDado);

    const culvertRecess = markNamedPart(makeMesh(
        'abutment_culvert_recess',
        makeRecessedPanel(0.92, 0.22, 0.12, 0.045, 0.08, 0.008),
        matStoneDark
    ));
    culvertRecess.position.set(0, 0.19, L.abutFrontZ - 0.02);
    animGroup.add(culvertRecess);

    const thresholdBeam = markNamedPart(makeMesh(
        'abutment_threshold_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.08, 0.14, 0.012, 1, 2.4)),
        matWoodDark
    ));
    thresholdBeam.position.set(0, L.deckY - 0.02, -0.04);
    animGroup.add(thresholdBeam);

    const approachGeo = makeRoundedBox(1.38, 0.036, 0.14, 0.008, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const ap = makeMesh(`approach_plank_${i + 1}`, approachGeo, i % 2 === 0 ? matWood : matWoodAlt);
        ap.position.set(0, L.deckY + 0.012, -0.19 - i * 0.155);
        ap.rotation.y = (rand() - 0.5) * 0.016;
        animGroup.add(ap);
    }
    approachGeo.dispose();

    const ashlarGeo = makeRoundedBox(0.22, 0.11, 0.024, 0.006, 1, 2.4);
    const ashlarPos = [[-0.64, 0.24, L.abutFrontZ + 0.006], [0.64, 0.22, L.abutFrontZ + 0.006], [-0.42, 0.25, -0.625], [0.38, 0.21, -0.625]];
    for (let i = 0; i < ashlarPos.length; i++) {
        const ash = makeMesh(`abutment_ashlar_${i + 1}`, ashlarGeo, matStoneDark);
        ash.position.set(ashlarPos[i][0], ashlarPos[i][1], ashlarPos[i][2]);
        animGroup.add(ash);
    }
    ashlarGeo.dispose();

    // 2. Twin Flanking Gatehouse Winch Posts (strictly inset |x| <= 0.98m)
    const timberH = L.postH - 0.36;
    const capProfile = [[-0.14, -0.14], [0.14, -0.14], [0.14, 0.14], [-0.14, 0.14]];
    const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capProfile, 0.10, 0.018, { axis: 'y', cornerRadius: 0.016 }));
    const finialGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));

    let frontPostMeshR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const plinth = markNamedPart(makeMesh(
            `post_plinth_${tag}`,
            makeRoundedBox(0.28, L.plinthH, 0.34, 0.014, 1, 2.5),
            matStoneDark
        ));
        plinth.position.set(px, L.plinthH * 0.5, L.postZ);
        animGroup.add(plinth);

        const timber = markNamedPart(makeMesh(
            `post_timber_${tag}`,
            makeRoundedBox(L.postW, timberH, L.postW, 0.016, 2, 2.4),
            matWoodDark
        ));
        timber.position.set(px, 0.36 + timberH * 0.5, L.postZ);
        animGroup.add(timber);
        if (sgn < 0) frontPostMeshR = timber;

        const brace = makeStrutBetween(
            `post_rear_brace_${tag}`,
            [px, L.abutH - 0.04, -0.54],
            [px, Math.min(L.postH * 0.56, 1.24), L.postZ - 0.05],
            [0.055, 0.048],
            matWood,
            { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
        brace.castShadow = true;

        const collar = makeMesh(
            `post_iron_collar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026, 0.072, L.postW + 0.026, 0.008, 1, 2.6)),
            matIron
        );
        collar.position.set(px, L.postH - 0.16, L.postZ);
        animGroup.add(collar);

        const cap = makeMesh(`post_cap_${tag}`, capGeo, matStoneDark);
        cap.position.set(px, L.postH + 0.02, L.postZ);
        animGroup.add(cap);

        const finial = makeMesh(`post_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(px, L.postH + 0.11, L.postZ);
        animGroup.add(finial);
    }
    capGeo.dispose();
    finialGeo.dispose();

    if (frontPostMeshR) {
        mountSurfaceDecal('post_heraldry_decal', frontPostMeshR, matCrestDecal, [0.16, 0.18], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.14], parent: animGroup
        });
    }

    // 3. Hinge Pillow Blocks & Articulated Drawbridge Deck (lid_pivot -> drawbridge_open_offset)
    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.12, 0.13, 0.012, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const kn = makeMesh(`hinge_knuckle_${tag}`, knuckleGeo, matIron);
        kn.position.set(sgn * (L.deckW * 0.5 + 0.04), L.hingeY, L.hingeZ - 0.02);
        animGroup.add(kn);
    }
    knuckleGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'drawbridge_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-75, 0] },
        defaultOpenRatio: openAmount
    }));
    const drawbridgeOff = makeOffsetGroup(lidPivot, 'drawbridge_open_offset', { rot: [L.openAngle, 0, 0] });

    const rAxle = 0.032;
    const axleGeo = new THREE.CylinderGeometry(rAxle, rAxle, L.deckW + 0.16, 10);
    axleGeo.rotateZ(Math.PI * 0.5);
    const axleMesh = markNamedPart(makeMesh('hinge_axle_shaft', axleGeo, matIron));
    axleMesh.position.set(0, 0, 0);
    drawbridgeOff.add(axleMesh);
    axleGeo.dispose();

    const stringerGeo = makeRoundedBox(0.10, 0.09, L.deckLength - 0.04, 0.010, 1, 2.4);
    for (const [idx, sx] of [-0.52, 0, 0.52].entries()) {
        const st = makeMesh(`deck_stringer_${idx + 1}`, stringerGeo, matWoodDark);
        st.position.set(sx, -0.025, L.deckLength * 0.5);
        drawbridgeOff.add(st);
    }
    stringerGeo.dispose();

    const plankCount = Math.max(7, Math.round(L.deckLength / 0.24));
    const plankStep = L.deckLength / plankCount;
    const plankDepth = plankStep - 0.018;
    const plankGeo = makeRoundedBox(L.deckW, L.plankThick, plankDepth, 0.009, 1, 2.4);
    let centerPlankMesh = null;
    const midIdx = Math.floor(plankCount * 0.5);

    for (let i = 0; i < plankCount; i++) {
        const pz = plankStep * (i + 0.5);
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodAlt);
        plank.position.set(0, 0.042, pz);
        if (i !== midIdx) {
            plank.rotation.z = (rand() - 0.5) * 0.014;
            plank.rotation.x = (rand() - 0.5) * 0.012;
        } else {
            centerPlankMesh = markNamedPart(plank);
        }
        drawbridgeOff.add(plank);
    }
    plankGeo.dispose();

    if (centerPlankMesh) {
        mountSurfaceDecal('deck_chevron_decal', centerPlankMesh, matDeckDecal, [0.46, 0.19], {
            face: '+y', surfaceOffset: 0.0045, parent: drawbridgeOff
        });
    }

    const curbGeo = makeRoundedBox(0.088, 0.068, L.deckLength - 0.06, 0.012, 1, 2.4);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.018, L.deckLength - 0.14, 0.005, 1, 2.6));
    const rRivet = 0.018;
    const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet, 0.022, 6);
    const shackleGeo = new THREE.TorusGeometry(0.052, 0.013, 6, 12);
    const shackleZ = L.deckLength * 0.74;
    const shackleX = L.deckW * 0.5 - 0.045;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`deck_curb_rail_${tag}`, curbGeo, matWoodDark));
        curb.position.set(sgn * (L.deckW * 0.5 - 0.048), 0.088, L.deckLength * 0.5);
        drawbridgeOff.add(curb);

        const strap = makeMesh(`deck_iron_strap_${tag}`, strapGeo, matIron);
        strap.position.set(sgn * (L.deckW * 0.5 - 0.16), 0.074, L.deckLength * 0.5);
        drawbridgeOff.add(strap);

        for (let r = 0; r < 4; r++) {
            const rz = 0.24 + r * ((L.deckLength - 0.48) / 3);
            const rv = makeMesh(`deck_rivet_${tag}_${r + 1}`, rivetGeo, matBrass);
            rv.position.set(sgn * (L.deckW * 0.5 - 0.16), 0.086, rz);
            drawbridgeOff.add(rv);
        }

        const shackle = markNamedPart(makeMesh(`deck_shackle_${tag}`, shackleGeo, matIron));
        shackle.position.set(sgn * shackleX, 0.126, shackleZ);
        shackle.rotation.y = Math.PI * 0.5;
        drawbridgeOff.add(shackle);
    }
    curbGeo.dispose();
    strapGeo.dispose();
    rivetGeo.dispose();
    shackleGeo.dispose();

    const noseLip = markNamedPart(makeMesh(
        'deck_nose_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.012, 0.068, 0.064, 0.010, 1, 2.6)),
        matIron
    ));
    noseLip.position.set(0, 0.040, L.deckLength);
    drawbridgeOff.add(noseLip);

    // 4. Optional Winch Crank, Pulley Sheaves, Dynamic Lifting Chains & Lantern Sconces
    if (hasWinchLanterns) {
        const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', animGroup, [0.64, 1.04, -0.30], {
            role: 'winch_crank',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        }));
        const winchOff = makeOffsetGroup(winchPivot, 'winch_spin_offset', { rot: [openAmount * 4.2, 0, 0] });

        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, 0.155, 0.118, 0.48), 0.036, 0.006, { axis: 'x' }));
        const winchWheel = markNamedPart(makeMesh('winch_cog_wheel', cogGeo, matIron));
        winchOff.add(winchWheel);
        cogGeo.dispose();

        const drumGeo = new THREE.CylinderGeometry(0.056, 0.056, 0.16, 10);
        drumGeo.rotateZ(Math.PI * 0.5);
        const winchDrum = makeMesh('winch_drum', drumGeo, matWoodDark);
        winchDrum.position.set(0.08, 0, 0);
        winchOff.add(winchDrum);
        drumGeo.dispose();

        const handleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.11, 8);
        handleGeo.rotateZ(Math.PI * 0.5);
        const crankHandle = makeMesh('winch_crank_handle', handleGeo, matBrass);
        crankHandle.position.set(-0.07, 0.11, 0);
        winchOff.add(crankHandle);
        handleGeo.dispose();

        const pulleyHousingGeo = makeRoundedBox(0.09, 0.15, 0.16, 0.012, 1, 2.5);
        const rPulley = 0.068;
        const pulleyWheelGeo = new THREE.CylinderGeometry(rPulley, rPulley, 0.044, 12);
        pulleyWheelGeo.rotateZ(Math.PI * 0.5);
        const linkGeo = new THREE.TorusGeometry(0.026, 0.009, 6, 10);
        const lanternCapGeo = makeFaceted(new THREE.ConeGeometry(0.072, 0.068, 6));
        const lanternCoreGeo = makeRoundedBox(0.084, 0.11, 0.084, 0.012, 1, 2.4);

        const cosA = Math.cos(L.openAngle);
        const sinA = Math.sin(L.openAngle);
        const shackleWorldY = L.hingeY + 0.126 * cosA - shackleZ * sinA;
        const shackleWorldZ = L.hingeZ + 0.126 * sinA + shackleZ * cosA;
        const pulleyY = L.postH - 0.26;
        const pulleyZ = L.postZ + 0.11;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.postX - 0.13);

            const housing = makeMesh(`pulley_housing_${tag}`, pulleyHousingGeo, matIron);
            housing.position.set(px, pulleyY, pulleyZ);
            animGroup.add(housing);

            const sheave = makeMesh(`pulley_sheave_${tag}`, pulleyWheelGeo, matBrass);
            sheave.position.set(px, pulleyY, pulleyZ + 0.03);
            animGroup.add(sheave);

            const pTop = [px, pulleyY, pulleyZ + 0.04];
            const pBot = [sgn * shackleX, shackleWorldY, shackleWorldZ];
            makeStrutBetween(`lift_chain_core_${tag}`, pTop, pBot, 0.010, matIron, {
                embed: 0.02, radialSeg: 6, parent: animGroup
            });

            const linkCount = 6;
            for (let k = 1; k <= linkCount; k++) {
                const t = k / (linkCount + 1);
                const lk = makeMesh(`lift_chain_link_${tag}_${k}`, linkGeo, matIron);
                lk.position.set(
                    pTop[0] + (pBot[0] - pTop[0]) * t,
                    pTop[1] + (pBot[1] - pTop[1]) * t,
                    pTop[2] + (pBot[2] - pTop[2]) * t
                );
                lk.rotation.y = k % 2 === 0 ? 0 : Math.PI * 0.5;
                animGroup.add(lk);
            }

            makeStrutBetween(
                `counterweight_chain_${tag}`,
                [px, pulleyY, pulleyZ - 0.04],
                [sgn * (L.postX - 0.16), L.abutH + 0.04, -0.34],
                0.011,
                matIron,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );

            // Lantern Sconce on front of post
            const lx = sgn * L.postX;
            const ly = L.postH - 0.54;
            const lz = L.postZ + 0.19;
            const bracket = makeMesh(`lantern_bracket_${tag}`, makeRoundedBox(0.055, 0.055, 0.16, 0.008, 1, 2.5), matIron);
            bracket.position.set(lx, ly + 0.09, lz - 0.06);
            const lCore = markNamedPart(makeMesh(`lantern_glow_${tag}`, lanternCoreGeo, matLanternGlow, false));
            lCore.position.set(lx, ly, lz);
            const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matIron);
            lCap.position.set(lx, ly + 0.082, lz);
            const lBase = makeMesh(`lantern_base_${tag}`, makeRoundedBox(0.096, 0.024, 0.096, 0.006, 1, 2.5), matBrass);
            lBase.position.set(lx, ly - 0.062, lz);
            animGroup.add(bracket, lCore, lCap, lBase);
        }
        pulleyHousingGeo.dispose();
        pulleyWheelGeo.dispose();
        linkGeo.dispose();
        lanternCapGeo.dispose();
        lanternCoreGeo.dispose();
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', drawbridgeOff, [0, 0.070, L.deckLength * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [0, L.deckY + 0.03, -0.34], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_abutment',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.abutH * 0.5, L.abutZ],
        halfExtents: [1.0, L.abutH * 0.5, L.abutD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_drawbridge_deck',
        type: 'box',
        parentNode: drawbridgeOff,
        center: [0, 0.035, L.deckLength * 0.5],
        halfExtents: [L.deckW * 0.5, 0.075, L.deckLength * 0.5],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_post_l',
        type: 'box',
        parentNode: animGroup,
        center: [L.postX, L.postH * 0.5, L.postZ],
        halfExtents: [0.14, L.postH * 0.5, 0.17],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_post_r',
        type: 'box',
        parentNode: animGroup,
        center: [-L.postX, L.postH * 0.5, L.postZ],
        halfExtents: [0.14, L.postH * 0.5, 0.17],
        layer: 'architecture'
    });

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
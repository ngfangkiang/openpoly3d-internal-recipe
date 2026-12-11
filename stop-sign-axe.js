// Asset: stop_sign_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi post-apocalyptic stop sign poleaxe with honed bevel edge, bolted iron clamps,
// dual-sided 512px STOP signage, solar road-reflector core_pivot, optional rear pry-spike & skinned caution ribbon.

export const meta = {
    id: 'stop_sign_axe',
    name: 'Stop Sign Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'post_apocalyptic', 'improvised', 'stop_sign', 'scrap', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'municipal_red', options: ['municipal_red', 'hazard_amber', 'bio_teal'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.98, step: 0.06 },
        signSize: { type: 'number', group: 'proportion', default: 0.40, min: 0.32, max: 0.50, step: 0.04 },
        hasRearSpike: { type: 'boolean', group: 'structure', default: true },
        hasHazardRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Street Stop Cleaver', values: { finish: 'municipal_red', shaftLength: 0.78, signSize: 0.40, hasRearSpike: true, hasHazardRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Alley Hatchet', values: { finish: 'hazard_amber', shaftLength: 0.62, signSize: 0.32, hasRearSpike: false, hasHazardRibbon: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Highway Executioner', values: { finish: 'municipal_red', shaftLength: 0.98, signSize: 0.50, hasRearSpike: true, hasHazardRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nightwatch Road Beacon', values: { finish: 'bio_teal', shaftLength: 0.84, signSize: 0.42, hasRearSpike: true, hasHazardRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Yield Chopper', values: { finish: 'hazard_amber', shaftLength: 0.72, signSize: 0.46, hasRearSpike: false, hasHazardRibbon: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scrap_survivor_hero', 'manhole_cover_shield', 'road_flare_baton', 'barricade_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeStrutBetween, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['municipal_red', 'hazard_amber', 'bio_teal'], 'municipal_red');
    const shaftLength = clamp(options.shaftLength, 0.62, 0.98, 0.78);
    const signSize = clamp(options.signSize, 0.32, 0.50, 0.40);
    const hasRearSpike = options.hasRearSpike !== undefined ? Boolean(options.hasRearSpike) : true;
    const hasHazardRibbon = options.hasHazardRibbon !== undefined ? Boolean(options.hasHazardRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, shaftLength, signSize, hasRearSpike, hasHazardRibbon, nightMode, scale: S });

    inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'bio_teal' ? 'epic' : 'rare'
    });

    const PALETTES = {
        municipal_red: { sign: '#C93B4B', edge: '#C8D4E0', shaft: '#8B96A4', iron: '#3A414A', grip: '#4E3524', tape: '#E5A93B', glow: '#FF9E2C', text: '#FFF6E5' },
        hazard_amber: { sign: '#D98E2B', edge: '#C4D0DC', shaft: '#7D8794', iron: '#343A42', grip: '#3F2D20', tape: '#C93B4B', glow: '#FF7B29', text: '#2B2F36' },
        bio_teal: { sign: '#2A8C82', edge: '#D0DCE8', shaft: '#6F7D8C', iron: '#2C333C', grip: '#3A322C', tape: '#E8C547', glow: '#00E5FF', text: '#EEF5FB' }
    };
    const pal = PALETTES[finish] || PALETTES.municipal_red;

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.024 * S,
        shaftLen: shaftLength * S,
        rShaft: 0.026 * S,
        rOct: (signSize * 0.5) * S,
        signThickX: 0.036 * S,
        clampThickX: 0.072 * S,
        hasRearSpike,
        hasHazardRibbon
    });

    const matSign = makeMat('mat_axe_sign', 'primary_surface', {
        color: pal.sign, roughness: 0.44, metalness: 0.14, weathering: 'subtle'
    });
    const matEdge = makeMat('mat_axe_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matShaft = makeMat('mat_axe_shaft', 'metal_hardware', {
        color: pal.shaft, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86
    });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTape = makeMat('mat_axe_tape', 'cloth_accent', {
        color: pal.tape, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBeacon = makeMat('mat_axe_beacon', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.municipal_red;
        if (matByName.mat_axe_sign) matByName.mat_axe_sign.color.set(p.sign);
        if (matByName.mat_axe_edge) matByName.mat_axe_edge.color.set(p.edge);
        if (matByName.mat_axe_shaft) matByName.mat_axe_shaft.color.set(p.shaft);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_tape) matByName.mat_axe_tape.color.set(p.tape);
        if (matByName.mat_axe_beacon) {
            matByName.mat_axe_beacon.color.set(p.glow);
            setDayEmissive(matByName.mat_axe_beacon, p.glow, 0.32);
            setNightEmissive(matByName.mat_axe_beacon, p.glow, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matIron, gem: matBeacon }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.012 * S],
        [0.038 * S, 0.030 * S], [0.028 * S, 0.042 * S], [0, 0.042 * S]
    ], 12));
    const pommelCap = markNamedPart(makeMesh('pommel_flange_cap', pommelCapGeo, matIron));
    pommelCap.position.set(0, gripRes.pommelBottomY - 0.016 * S, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const guardY = gripRes.topY + 0.014 * S;
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S], [0.034 * S, -0.020 * S], [0.048 * S, -0.008 * S],
        [0.048 * S, 0.010 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
    ], 12));
    const flangeMesh = markNamedPart(makeMesh('axe_handguard_flange', flangeGeo, matIron));
    flangeMesh.position.set(0, guardY, 0);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const haftStartY = gripRes.topY - 0.008 * S;
    const haftTopY = gripRes.topY + L.shaftLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, haftStartY], [L.rShaft * 0.96, haftStartY],
        [L.rShaft * 0.92, haftStartY + L.shaftLen * 0.28],
        [L.rShaft * 1.04, haftStartY + L.shaftLen * 0.62],
        [L.rShaft * 1.12, haftTopY - 0.04 * S],
        [L.rShaft * 1.16, haftTopY], [0, haftTopY]
    ], 10));
    const shaftMesh = markNamedPart(makeMesh('axe_shaft', shaftGeo, matShaft));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const tapeLowGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.08, 0], [L.rShaft * 1.14, 0.025 * S],
        [L.rShaft * 1.12, 0.055 * S], [L.rShaft * 1.06, 0.072 * S], [0, 0.072 * S]
    ], 12);
    const tapeLow = makeMesh('axe_tape_collar_low', tapeLowGeo, matTape);
    tapeLow.position.set(0, guardY + 0.055 * S, 0);
    animGroup.add(tapeLow);
    tapeLowGeo.dispose();

    const tapeHighGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.16, 0], [L.rShaft * 1.22, 0.022 * S],
        [L.rShaft * 1.18, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const tapeHigh = makeMesh('axe_tape_collar_high', tapeHighGeo, matTape);
    tapeHigh.position.set(0, haftStartY + L.shaftLen * 0.44, 0);
    animGroup.add(tapeHigh);
    tapeHighGeo.dispose();

    const ribGeo = makeRoundedBox(0.014 * S, L.shaftLen * 0.52, 0.022 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`axe_shaft_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matIron);
        rib.position.set(sx * (L.rShaft * 0.94), haftStartY + L.shaftLen * 0.42, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const headCenterY = haftTopY - L.rOct * 0.84;
    const headCenterZ = L.rOct * 0.88;
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(ang) * L.rOct, Math.sin(ang) * L.rOct]);
    }
    const signGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.signThickX, 0.007 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const signMesh = markNamedPart(makeMesh('stop_sign_head', signGeo, matSign));
    signMesh.position.set(0, headCenterY, headCenterZ);
    animGroup.add(signMesh);
    signGeo.dispose();

    const edgePts = [
        [L.rOct * 0.28, L.rOct * 0.94],
        [L.rOct * 0.86, L.rOct * 0.74],
        [L.rOct * 1.10, L.rOct * 0.34],
        [L.rOct * 1.12, -L.rOct * 0.34],
        [L.rOct * 0.86, -L.rOct * 0.74],
        [L.rOct * 0.28, -L.rOct * 0.94],
        [L.rOct * 0.52, -L.rOct * 0.58],
        [L.rOct * 0.72, 0],
        [L.rOct * 0.52, L.rOct * 0.58]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.signThickX * 0.68, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const edgeMesh = markNamedPart(makeMesh('axe_cutting_edge', edgeGeo, matEdge));
    edgeMesh.position.set(0, headCenterY, headCenterZ);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    const signDecalMat = makeCanvasDecal('mat_stop_sign_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI / 4);
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fillStyle = pal.sign;
        ctx2d.fill();
        ctx2d.lineWidth = w * 0.045;
        ctx2d.strokeStyle = pal.text;
        ctx2d.stroke();

        ctx2d.fillStyle = pal.text;
        ctx2d.font = `900 ${Math.round(w * 0.27)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STOP', cx, cy + h * 0.02, w * 0.68);
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });

    const decalSpan = L.rOct * 1.16;
    mountSurfaceDecal('stop_sign_decal_l', signMesh, signDecalMat, [decalSpan, decalSpan], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('stop_sign_decal_r', signMesh, signDecalMat, [decalSpan, decalSpan], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const clampCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampThickX * 1.06, 0.052 * S, 0.088 * S, 0.010 * S, 2, 2.5));
    const clampTop = markNamedPart(makeMesh('clamp_collar_top', clampCollarGeo, matIron));
    clampTop.position.set(0, headCenterY + L.rOct * 0.44, 0.008 * S);
    animGroup.add(clampTop);
    const clampBot = markNamedPart(makeMesh('clamp_collar_bot', clampCollarGeo, matIron));
    clampBot.position.set(0, headCenterY - L.rOct * 0.44, 0.008 * S);
    animGroup.add(clampBot);
    clampCollarGeo.dispose();

    const clampPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.rOct * 1.04, 0.092 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const plate = makeMesh(`clamp_plate_${sx > 0 ? 'l' : 'r'}`, clampPlateGeo, matIron);
        plate.position.set(sx * (L.signThickX * 0.5 + 0.014 * S), headCenterY, 0.012 * S);
        animGroup.add(plate);
    }
    clampPlateGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    const boltOffsetsY = [-L.rOct * 0.34, 0, L.rOct * 0.34];
    for (let i = 0; i < boltOffsetsY.length; i++) {
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`clamp_bolt_${i}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matEdge);
            bolt.position.set(sx * (L.signThickX * 0.5 + 0.025 * S), headCenterY + boltOffsetsY[i], 0.028 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.095 * S, 0.068 * S, 0.006 * S, 2, 2.4));
    const scrapCheek = markNamedPart(makeMesh('scrap_cheek_plate', cheekGeo, matShaft));
    scrapCheek.position.set(L.clampThickX * 0.52, headCenterY - L.rOct * 0.14, -0.008 * S);
    scrapCheek.rotation.x = 0.12;
    animGroup.add(scrapCheek);
    cheekGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const reflectorStud = makeMesh('reflector_stud', studGeo, matBeacon, false);
    reflectorStud.position.set(-(L.clampThickX * 0.52), headCenterY + L.rOct * 0.18, -0.010 * S);
    animGroup.add(reflectorStud);
    studGeo.dispose();

    makeStrutBetween(
        'axe_lower_brace_strut',
        [0, headCenterY - L.rOct * 1.18, 0.010 * S],
        [0, headCenterY - L.rOct * 0.68, headCenterZ + L.rOct * 0.16],
        [0.014 * S, 0.012 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    if (L.hasRearSpike) {
        const spikeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.056 * S, 0.008 * S, 2, 2.4));
        const spikeBracket = makeMesh('rear_spike_bracket', spikeBracketGeo, matIron);
        spikeBracket.position.set(0, headCenterY + 0.025 * S, -0.036 * S);
        animGroup.add(spikeBracket);
        spikeBracketGeo.dispose();

        const spikePts = [
            [0.015 * S, 0.032 * S], [-0.085 * S, 0.042 * S],
            [-0.175 * S, 0.008 * S], [-0.145 * S, -0.034 * S],
            [-0.068 * S, -0.022 * S], [0.015 * S, -0.030 * S]
        ];
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, 0.028 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.15);
        const spikeMesh = markNamedPart(makeMesh('rear_pry_spike', spikeGeo, matEdge));
        spikeMesh.position.set(0, headCenterY + 0.025 * S, -0.038 * S);
        animGroup.add(spikeMesh);
        spikeGeo.dispose();

        makeStrutBetween(
            'rear_spike_gusset',
            [0, headCenterY - 0.065 * S, -0.016 * S],
            [0, headCenterY + 0.004 * S, -0.095 * S],
            [0.010 * S, 0.009 * S],
            matIron,
            { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.018 * S],
        [0.032 * S, 0.034 * S], [0, 0.034 * S]
    ], 12));
    const finialCap = markNamedPart(makeMesh('shaft_finial_cap', finialGeo, matIron));
    finialCap.position.set(0, haftTopY - 0.006 * S, 0);
    animGroup.add(finialCap);
    finialGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(0.036 * S, 0.007 * S, 6, 12);
    const cageRing = makeMesh('beacon_cage_ring', cageRingGeo, matIron);
    cageRing.position.set(0, haftTopY + 0.046 * S, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, haftTopY + 0.046 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    corePivot.add(makeMesh('beacon_core_prism', prismGeo, matBeacon, false));
    prismGeo.dispose();

    if (L.hasHazardRibbon) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matIron);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.026 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.032 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const ribbon = makeSkinnedTube('weapon_hazard_ribbon', [
            [0, 0, 0], [0.010 * S, -0.068 * S, -0.012 * S], [0.016 * S, -0.142 * S, -0.018 * S]
        ], [0.016 * S, 0.024 * S, 0.010 * S], matTape, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of ribbon.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headCenterY + L.rOct * 0.35, headCenterZ + L.rOct * 0.96], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_stop_sign_axe', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
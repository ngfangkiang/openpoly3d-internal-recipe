// Asset: woodsman_felling_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi two-handed woodsman felling axe with S-curved hickory haft, forged bearded head, and optional overstrike guard & poll spike.
export const meta = {
    id: 'woodsman_felling_axe',
    name: 'Woodsman Felling Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'chopping_tool'],
    sceneTags: ['weapon', 'axe', 'felling_axe', 'woodsman', 'lumberjack', 'forestry', 'tool', 'dwarf_veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'hickory', options: ['hickory', 'ash', 'charred_oak'] },
        haftLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.12, step: 0.06 },
        headWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.32, step: 0.02 },
        hasLeatherGuard: { type: 'boolean', group: 'structure', default: true },
        hasPollSpike: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Master Felling Axe', values: { woodFinish: 'hickory', haftLength: 0.94, headWidth: 0.26, hasLeatherGuard: true, hasPollSpike: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Camp Forest Axe', values: { woodFinish: 'ash', haftLength: 0.74, headWidth: 0.20, hasLeatherGuard: false, hasPollSpike: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Great Timber Splitter', values: { woodFinish: 'charred_oak', haftLength: 1.12, headWidth: 0.32, hasLeatherGuard: true, hasPollSpike: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Ember-Forged Axe', values: { woodFinish: 'charred_oak', haftLength: 0.98, headWidth: 0.28, hasLeatherGuard: true, hasPollSpike: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bearded Pick-Axe', values: { woodFinish: 'hickory', haftLength: 0.86, headWidth: 0.30, hasLeatherGuard: false, hasPollSpike: true, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['woodsman_camp_hatchet', 'timber_chopping_stump', 'forestry_log_pile', 'ranger_field_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot,
        inferEquipmentRoleProfile, makeLoftSurface, makeBeveledExtrude,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['hickory', 'ash', 'charred_oak'], 'hickory');
    const haftLength = clamp(options.haftLength, 0.74, 1.12, 0.94);
    const headWidth = clamp(options.headWidth, 0.20, 0.32, 0.26);
    const hasLeatherGuard = options.hasLeatherGuard !== undefined ? Boolean(options.hasLeatherGuard) : true;
    const hasPollSpike = options.hasPollSpike !== undefined ? Boolean(options.hasPollSpike) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, haftLength, headWidth, hasLeatherGuard, hasPollSpike, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: hasPollSpike ? 'epic' : 'rare', hostRoleTrack: 'dwarf_veteran'
    });

    const PALETTES = {
        hickory: { wood: '#9C6B3F', wedge: '#6E4726', leather: '#5A3A22', lanyard: '#C93B4B', steel: '#C2CEDB', iron: '#3A414A', brass: '#D4A24C', ember: '#FF7A1A' },
        ash: { wood: '#C49A6C', wedge: '#7B5430', leather: '#6B4428', lanyard: '#3B8C5A', steel: '#CBD6E2', iron: '#464E58', brass: '#CFA052', ember: '#FF9E2C' },
        charred_oak: { wood: '#5C3C24', wedge: '#3E2818', leather: '#3D2618', lanyard: '#B8333E', steel: '#B4C0CC', iron: '#2C313A', brass: '#D8A84E', ember: '#FF5E1A' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.hickory;

    const haftBotY = -0.24 * S;
    const haftLenS = haftLength * S;
    const haftTopY = haftBotY + haftLenS;
    const headCenterY = haftTopY - 0.082 * S;
    const headSpanZ = headWidth * S;
    const pollLen = headSpanZ * 0.34;
    const bladeBodyFrontZ = headSpanZ * 0.50;
    const bitFrontZ = headSpanZ * 0.66;
    const offhandY = clamp(haftLenS * 0.28, 0.16 * S, 0.32 * S, 0.24 * S);

    const L = strictLayout({
        S,
        haftBotY,
        haftTopY,
        haftLen: haftLenS,
        headCenterY,
        headSpanZ,
        pollLen,
        bladeBodyFrontZ,
        bitFrontZ,
        headThickX: 0.060 * S,
        edgeThickX: 0.032 * S,
        eyeThickX: 0.068 * S,
        eyeDepthZ: 0.092 * S,
        eyeHeightY: 0.118 * S,
        rGripX: 0.019 * S,
        rGripZ: 0.025 * S,
        offhandY,
        offhandZ: 0.010 * S,
        hasLeatherGuard: hasLeatherGuard ? 1 : 0,
        hasPollSpike: hasPollSpike ? 1 : 0
    });

    const matWood = makeMat('mat_axe_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matWedge = makeMat('mat_axe_wedge', 'wood_natural', { color: pal.wedge, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matLeather = makeMat('mat_axe_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matLanyard = makeMat('mat_axe_lanyard', 'cloth_accent', { color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matSteel = makeMat('mat_axe_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, weathering: 'subtle' });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matEmber = makeMat('mat_axe_ember', 'emissive_core', {
        color: pal.ember, roughness: 0.14, metalness: 0.12,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.45 : 0.06,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.hickory;
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_wedge) matByName.mat_axe_wedge.color.set(p.wedge);
        if (matByName.mat_axe_leather) matByName.mat_axe_leather.color.set(p.leather);
        if (matByName.mat_axe_lanyard) matByName.mat_axe_lanyard.color.set(p.lanyard);
        if (matByName.mat_axe_steel) matByName.mat_axe_steel.color.set(p.steel);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_ember) {
            matByName.mat_axe_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_axe_ember, p.ember, 0.06);
            setNightEmissive(matByName.mat_axe_ember, p.ember, 1.45);
        }
    });

    const haftPath = [
        [0, L.haftBotY, -0.022 * S],
        [0, L.haftBotY + L.haftLen * 0.10, -0.008 * S],
        [0, -0.095 * S, 0],
        [0, 0, 0],
        [0, 0.095 * S, 0],
        [0, L.offhandY, L.offhandZ],
        [0, L.headCenterY - 0.13 * S, 0.006 * S],
        [0, L.headCenterY, 0],
        [0, L.haftTopY + 0.008 * S, 0]
    ];
    const haftStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.021 * S, scaleY: 0.032 * S },
        { t: 0.10, profile: 'circle', scaleX: 0.020 * S, scaleY: 0.028 * S },
        { t: 0.22, profile: 'circle', scaleX: L.rGripX, scaleY: L.rGripZ },
        { t: 0.38, profile: 'circle', scaleX: L.rGripX, scaleY: L.rGripZ },
        { t: 0.56, profile: 'circle', scaleX: 0.021 * S, scaleY: 0.028 * S },
        { t: 0.78, profile: 'circle', scaleX: 0.022 * S, scaleY: 0.032 * S },
        { t: 0.92, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.037 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.023 * S, scaleY: 0.035 * S }
    ];
    const haftGeo = makeLoftSurface(haftPath, haftStations, {
        tubularSeg: 24, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const haftMesh = markNamedPart(makeMesh('axe_haft_main', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const fawnFootGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, 0.022 * S], [0.026 * S, 0.022 * S],
        [0.034 * S, -0.018 * S], [0.016 * S, -0.036 * S],
        [-0.050 * S, -0.032 * S], [-0.056 * S, -0.006 * S]
    ], 0.044 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    const fawnFoot = markNamedPart(makeMesh('axe_fawns_foot', fawnFootGeo, matWood));
    fawnFoot.position.set(0, L.haftBotY - 0.006 * S, -0.018 * S);
    animGroup.add(fawnFoot);
    fawnFootGeo.dispose();

    const pommelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.072 * S, 0.006 * S, 2, 2.4));
    const pommelCap = markNamedPart(makeMesh('axe_pommel_cap', pommelCapGeo, matBrass));
    pommelCap.position.set(0, L.haftBotY - 0.040 * S, -0.028 * S);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGripX + 0.003 * S, -0.088 * S, 0.088 * S, {
        turns: 6, samples: 64, thickness: 0.005 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('axe_grip_wrap', gripWrapGeo, matLeather));
    gripWrap.scale.set(1.0, 1.0, L.rGripZ / L.rGripX);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const gripRingGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rGripX + 0.006 * S, -0.012 * S],
        [L.rGripX + 0.009 * S, -0.005 * S], [L.rGripX + 0.009 * S, 0.005 * S],
        [L.rGripX + 0.006 * S, 0.012 * S], [0, 0.012 * S]
    ], 16, [1.0, 1.0, L.rGripZ / L.rGripX]);
    for (const [idx, yPos] of [[-0.094 * S, 'bot'], [0.094 * S, 'top']]) {
        const ring = makeMesh(`axe_grip_ring_${yPos}`, gripRingGeo, matBrass);
        ring.position.set(0, idx, 0);
        animGroup.add(ring);
    }
    gripRingGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(0.024 * S, -0.042 * S, 0.042 * S, {
        turns: 3.5, samples: 40, thickness: 0.0045 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offhandWrap = markNamedPart(makeMesh('axe_offhand_band', offhandWrapGeo, matLeather));
    offhandWrap.position.set(0, L.offhandY, L.offhandZ);
    offhandWrap.scale.set(1.0, 1.0, 1.24);
    animGroup.add(offhandWrap);
    offhandWrapGeo.dispose();

    const offRingGeo = makeLatheProfile([
        [0, -0.008 * S], [0.025 * S, -0.008 * S], [0.027 * S, 0], [0.025 * S, 0.008 * S], [0, 0.008 * S]
    ], 14, [1.0, 1.0, 1.25]);
    for (const [dy, tag] of [[-0.046 * S, 'bot'], [0.046 * S, 'top']]) {
        const oRing = makeMesh(`axe_offhand_ring_${tag}`, offRingGeo, matBrass);
        oRing.position.set(0, L.offhandY + dy, L.offhandZ);
        animGroup.add(oRing);
    }
    offRingGeo.dispose();

    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX, L.eyeHeightY, L.eyeDepthZ, 0.012 * S, 2, 2.45), 0.14);
    const eyeMesh = markNamedPart(makeMesh('axe_head_eye', eyeGeo, matIron));
    eyeMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(eyeMesh);
    eyeGeo.dispose();

    const woodWedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.058 * S, 0.005 * S, 2, 2.4));
    const woodWedge = markNamedPart(makeMesh('axe_eye_wedge_wood', woodWedgeGeo, matWedge));
    woodWedge.position.set(0, L.haftTopY + 0.010 * S, 0);
    animGroup.add(woodWedge);
    woodWedgeGeo.dispose();

    const ironWedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.018 * S, 0.046 * S, 0.003 * S, 2, 2.4));
    const ironWedge = makeMesh('axe_eye_wedge_iron', ironWedgeGeo, matIron);
    ironWedge.position.set(0, L.haftTopY + 0.018 * S, 0);
    animGroup.add(ironWedge);
    ironWedgeGeo.dispose();

    const bladeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.016 * S, 0.056 * S],
        [L.bladeBodyFrontZ * 0.52, 0.068 * S],
        [L.bladeBodyFrontZ, 0.098 * S],
        [L.bladeBodyFrontZ + 0.012 * S, 0.006 * S],
        [L.bladeBodyFrontZ * 0.94, -0.114 * S],
        [L.bladeBodyFrontZ * 0.42, -0.096 * S],
        [0.016 * S, -0.056 * S]
    ], L.headThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const bladeBody = markNamedPart(makeMesh('axe_blade_body', bladeBodyGeo, matIron));
    bladeBody.position.set(0, L.headCenterY, 0);
    animGroup.add(bladeBody);
    bladeBodyGeo.dispose();

    const cutEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.bladeBodyFrontZ * 0.68, 0.088 * S],
        [L.bitFrontZ * 0.95, 0.108 * S],
        [L.bitFrontZ + 0.008 * S, 0.054 * S],
        [L.bitFrontZ + 0.010 * S, -0.012 * S],
        [L.bitFrontZ * 0.96, -0.084 * S],
        [L.bitFrontZ * 0.88, -0.126 * S],
        [L.bladeBodyFrontZ * 0.64, -0.104 * S]
    ], L.edgeThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.18);
    const cutEdge = markNamedPart(makeMesh('axe_cutting_edge', cutEdgeGeo, matSteel));
    cutEdge.position.set(0, L.headCenterY, 0);
    animGroup.add(cutEdge);
    cutEdgeGeo.dispose();

    const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.94, L.eyeHeightY * 0.86, L.pollLen, 0.011 * S, 2, 2.45), 0.14);
    const pollMesh = markNamedPart(makeMesh('axe_poll_block', pollGeo, matIron));
    pollMesh.position.set(0, L.headCenterY, -L.pollLen * 0.52);
    animGroup.add(pollMesh);
    pollGeo.dispose();

    const pollFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.78, L.eyeHeightY * 0.70, 0.020 * S, 0.006 * S, 2, 2.4));
    const pollFace = makeMesh('axe_poll_face', pollFaceGeo, matSteel);
    pollFace.position.set(0, L.headCenterY, -L.pollLen - 0.004 * S);
    animGroup.add(pollFace);
    pollFaceGeo.dispose();

    const cheekX = L.headThickX * 0.5 + 0.005 * S;
    const cheekZ = L.bladeBodyFrontZ * 0.56;
    for (const [sx, tag, faceAxis] of [[1, 'l', '+x'], [-1, 'r', '-x']]) {
        const panelGeo = makeRecessedPanel(0.014 * S, 0.092 * S, L.bladeBodyFrontZ * 0.46, 0.011 * S, 0.007 * S, 0.003 * S, { upAxis: faceAxis });
        const panel = makeMesh(`axe_cheek_panel_${tag}`, panelGeo, matIron);
        panel.position.set(sx * cheekX, L.headCenterY - 0.008 * S, cheekZ);
        animGroup.add(panel);
        panelGeo.dispose();

        const emberGeo = makeRoundedBox(0.007 * S, 0.036 * S, 0.014 * S, 0.003 * S, 2, 2.4);
        const ember = makeMesh(`axe_ember_inlay_${tag}`, emberGeo, matEmber, false);
        ember.position.set(sx * (cheekX + 0.002 * S), L.headCenterY - 0.008 * S, cheekZ);
        animGroup.add(ember);
        emberGeo.dispose();
    }

    const stampMat = makeCanvasDecal('mat_axe_maker_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.72, h * 0.58);
        ctx2d.lineTo(w * 0.58, h * 0.58);
        ctx2d.lineTo(w * 0.76, h * 0.76);
        ctx2d.lineTo(w * 0.24, h * 0.76);
        ctx2d.lineTo(w * 0.42, h * 0.58);
        ctx2d.lineTo(w * 0.28, h * 0.58);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.40 });
    mountSurfaceDecal('axe_stamp_l', eyeMesh, stampMat, [0.064 * S, 0.064 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('axe_stamp_r', eyeMesh, stampMat, [0.064 * S, 0.064 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const neckFerruleGeo = makeLatheProfile([
        [0, -0.022 * S], [0.028 * S, -0.022 * S], [0.031 * S, -0.008 * S],
        [0.031 * S, 0.012 * S], [0.029 * S, 0.022 * S], [0, 0.022 * S]
    ], 16, [1.0, 1.0, 1.38]);
    const neckFerrule = markNamedPart(makeMesh('axe_neck_ferrule', neckFerruleGeo, matIron));
    neckFerrule.position.set(0, L.headCenterY - 0.068 * S, 0.002 * S);
    animGroup.add(neckFerrule);
    neckFerruleGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.145 * S, 0.032 * S, 0.004 * S, 2, 2.4));
    const rRivet = 0.007 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
        const langet = makeMesh(`axe_langet_${tag}`, langetGeo, matIron);
        langet.position.set(sx * 0.026 * S, L.headCenterY - 0.115 * S, 0.004 * S);
        animGroup.add(langet);
        for (const [ri, ry] of [-0.088 * S, -0.152 * S].entries()) {
            const riv = makeMesh(`axe_langet_rivet_${tag}_${ri}`, rivetGeo, matBrass);
            riv.position.set(sx * 0.032 * S, L.headCenterY + ry, 0.004 * S);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    if (hasPollSpike) {
        const spikeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.86, 0.068 * S, 0.032 * S, 0.008 * S, 2, 2.4));
        const spikeCollar = markNamedPart(makeMesh('axe_poll_spike_collar', spikeCollarGeo, matBrass));
        spikeCollar.position.set(0, L.headCenterY, -L.pollLen - 0.008 * S);
        animGroup.add(spikeCollar);
        spikeCollarGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.pollLen - 0.004 * S, 0.026 * S],
            [-L.pollLen - 0.062 * S, 0.016 * S],
            [-L.pollLen - 0.112 * S, -0.024 * S],
            [-L.pollLen - 0.054 * S, -0.026 * S],
            [-L.pollLen - 0.004 * S, -0.028 * S]
        ], 0.026 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.16);
        const pollSpike = markNamedPart(makeMesh('axe_poll_spike', spikeGeo, matSteel));
        pollSpike.position.set(0, L.headCenterY, 0);
        animGroup.add(pollSpike);
        spikeGeo.dispose();

        for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
            const pin = makeMesh(`axe_poll_spike_pin_${tag}`, rivetGeo, matIron);
            pin.position.set(sx * (L.headThickX * 0.44), L.headCenterY, -L.pollLen - 0.008 * S);
            animGroup.add(pin);
        }
    }

    if (hasLeatherGuard) {
        const guardCollarGeo = makeLatheProfile([
            [0, -0.056 * S], [0.029 * S, -0.056 * S], [0.033 * S, -0.044 * S],
            [0.034 * S, 0.044 * S], [0.031 * S, 0.056 * S], [0, 0.056 * S]
        ], 16, [1.0, 1.0, 1.38]);
        const guardCollar = markNamedPart(makeMesh('overstrike_collar', guardCollarGeo, matLeather));
        guardCollar.position.set(0, L.headCenterY - 0.148 * S, 0.005 * S);
        animGroup.add(guardCollar);
        guardCollarGeo.dispose();

        const seamStripGeo = makeRoundedBox(0.016 * S, 0.104 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const seamStrip = makeMesh('overstrike_seam_strip', seamStripGeo, matWedge);
        seamStrip.position.set(0, L.headCenterY - 0.148 * S, -0.041 * S);
        animGroup.add(seamStrip);
        seamStripGeo.dispose();

        for (const [ri, dy] of [-0.034 * S, 0, 0.034 * S].entries()) {
            const stud = makeMesh(`overstrike_rivet_${ri}`, rivetGeo, matBrass);
            stud.position.set(0, L.headCenterY - 0.148 * S + dy, -0.048 * S);
            animGroup.add(stud);
        }

        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const lanyardRing = markNamedPart(makeMesh('pommel_lanyard_ring', ringGeo, matBrass));
        lanyardRing.position.set(0, L.haftBotY - 0.048 * S, -0.038 * S);
        lanyardRing.rotation.y = Math.PI * 0.5;
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.haftBotY - 0.054 * S, -0.038 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('axe_lanyard_tassel', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.012 * S], [0.010 * S, -0.130 * S, -0.018 * S]
        ], [0.011 * S, 0.017 * S, 0.007 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.30
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }
    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, L.offhandZ], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headCenterY + 0.02 * S, L.bitFrontZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_axe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([eyeMesh, bladeBody, cutEdge, pollMesh], { name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
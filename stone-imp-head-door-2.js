// Asset: stone_imp_head_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Grid-Locked 2.000m Dungeon Portal
// Sculpted stone imp head framing a double-leaf hinged dungeon doorway with recessed vestibule.

export const meta = {
    id: 'stone_imp_head_door',
    name: 'Stone Imp Head Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'arcane_portal'],
    sceneTags: ['dungeon', 'wall', 'modular', 'door', 'imp', 'gargoyle', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_basalt', options: ['crypt_basalt', 'obsidian_ember', 'mossy_gargoyle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasImpHorns: { type: 'boolean', group: 'structure', default: true },
        hasBrazierSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Imp Portal',
            values: { colorway: 'crypt_basalt', accentColor: '', wallHeight: 3.0, hasImpHorns: true, hasBrazierSconces: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Imp Door',
            values: { colorway: 'crypt_basalt', accentColor: '', wallHeight: 2.6, hasImpHorns: false, hasBrazierSconces: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Obsidian Gate',
            values: { colorway: 'obsidian_ember', accentColor: '', wallHeight: 3.4, hasImpHorns: true, hasBrazierSconces: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Awakened Night Maw',
            values: { colorway: 'obsidian_ember', accentColor: '#FF5A1F', wallHeight: 3.0, hasImpHorns: true, hasBrazierSconces: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Gargoyle Arch',
            values: { colorway: 'mossy_gargoyle', accentColor: '#3FB950', wallHeight: 3.2, hasImpHorns: false, hasBrazierSconces: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_imp_brazier_pillar', 'carved_gargoyle_wall_module', 'iron_bound_crypt_chest', 'arcane_floor_rune_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_basalt', 'obsidian_ember', 'mossy_gargoyle'], 'crypt_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasImpHorns = options.hasImpHorns !== undefined ? Boolean(options.hasImpHorns) : true;
    const hasBrazierSconces = options.hasBrazierSconces !== undefined ? Boolean(options.hasBrazierSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasImpHorns, hasBrazierSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_basalt: { stone: '#68717D', trim: '#4B525E', bone: '#BEB6A4', wood: '#5A3A22', iron: '#343B45', brass: '#C89B4B', glow: '#FF8C24' },
        obsidian_ember: { stone: '#454954', trim: '#2E323B', bone: '#A6998C', wood: '#472B1B', iron: '#2A2E36', brass: '#D49A42', glow: '#FF4E1A' },
        mossy_gargoyle: { stone: '#5F6E64', trim: '#424F47', bone: '#B7B8A6', wood: '#4D3826', iron: '#30373D', brass: '#B6994C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.42,
        corniceH: 0.22,
        doorW: 1.12,
        doorH: 1.94,
        sidePierW: (2.0 - 1.12) * 0.5,
        impCenterY: 2.24,
        impFaceZ: 0.36 * 0.5,
        leafGap: 0.012,
        doorThick: 0.064,
        rEye: 0.056,
        rHornBase: 0.072,
        rRing: 0.052,
        hasImpHorns,
        hasBrazierSconces
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_imp_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_imp_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matBone = makeMat('mat_imp_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.64, metalness: 0.04,
        microTexture: true, microKind: 'horn_bone'
    });
    const matWood = makeMat('mat_imp_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_imp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_imp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_imp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_imp_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#252932';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.24);
        ctx2d.lineTo(cx + w * 0.21, cy + h * 0.16);
        ctx2d.lineTo(cx - w * 0.21, cy + h * 0.16);
        ctx2d.closePath();
        ctx2d.stroke();

        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + h * 0.02, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.35,
        metalness: 0.15,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_imp_stone) matByName.mat_imp_stone.color.set(p.stone);
        if (matByName.mat_imp_trim) matByName.mat_imp_trim.color.set(p.trim);
        if (matByName.mat_imp_bone) matByName.mat_imp_bone.color.set(p.bone);
        if (matByName.mat_imp_wood) matByName.mat_imp_wood.color.set(p.wood);
        if (matByName.mat_imp_iron) matByName.mat_imp_iron.color.set(p.iron);
        if (matByName.mat_imp_brass) matByName.mat_imp_brass.color.set(p.brass);
        if (matByName.mat_imp_glow) {
            matByName.mat_imp_glow.color.set(g);
            setDayEmissive(matByName.mat_imp_glow, g, 0.45);
            setNightEmissive(matByName.mat_imp_glow, g, 1.85);
        }
        if (matByName.mat_imp_rune_decal) {
            setDayEmissive(matByName.mat_imp_rune_decal, g, 0.25);
            setNightEmissive(matByName.mat_imp_rune_decal, g, 1.35);
        }
    });

    // ---- 1. Modular 2.000m Dungeon Wall Frame (Seamless Mating at x = ±1.000m) ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.014, L.dadoH, L.wallD + 0.036, 0.012, 1, smoothVal);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.doorH + 0.08, L.wallD + 0.056, 0.014, 1, smoothVal));

    const pierNodes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierNodes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.075), (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.07, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down cornice bevel blocks & iron hoist rings
    const dentilGeo = makeRoundedBox(0.18, 0.048, L.wallD + 0.02, 0.008, 1, 2.5);
    for (const [idx, dx] of [-0.74, -0.37, 0, 0.37, 0.74].entries()) {
        const dentil = makeMesh(`cornice_cap_${idx + 1}`, dentilGeo, matStone);
        dentil.position.set(dx, L.wallH + 0.018, 0);
        animGroup.add(dentil);
    }
    dentilGeo.dispose();

    const topRingGeo = new THREE.TorusGeometry(0.042, 0.010, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ring = makeMesh(`cornice_hoist_ring_${tag}`, topRingGeo, matIron);
        ring.position.set(sgn * 0.56, L.wallH + 0.025, 0);
        ring.rotation.x = Math.PI * 0.5;
        animGroup.add(ring);
    }
    topRingGeo.dispose();

    // Recessed doorway vestibule (never a blind sealed wall)
    const vestibule = markNamedPart(makeMesh(
        'portal_vestibule',
        makeRecessedPanel(L.doorW - 0.02, L.doorH - 0.01, 0.24, 0.055, 0.20, 0.010),
        matTrim
    ));
    vestibule.position.set(0, L.doorH * 0.5, -0.02);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // Threshold sill & rear arch trim for back-3/4 polish
    const threshold = markNamedPart(makeMesh(
        'portal_threshold',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.14, 0.052, L.wallD + 0.12, 0.012, 1, 2.4)),
        matTrim
    ));
    threshold.position.set(0, 0.026, 0.02);
    animGroup.add(threshold);

    const rearLintel = markNamedPart(makeMesh(
        'rear_arch_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.24, 0.16, 0.06, 0.012, 1, 2.5)),
        matTrim
    ));
    rearLintel.position.set(0, L.doorH + 0.08, -L.impFaceZ - 0.025);
    animGroup.add(rearLintel);

    const rearBar = makeMesh('rear_iron_tiebar', makeRoundedBox(L.doorW + 0.36, 0.055, 0.036, 0.008, 1, 2.6), matIron);
    rearBar.position.set(0, L.doorH + 0.24, -L.impFaceZ - 0.018);
    animGroup.add(rearBar);

    const ashlarSpecs = [
        [-0.78, 0.92, L.impFaceZ + 0.008],
        [0.77, 1.34, L.impFaceZ + 0.008],
        [-0.75, 1.72, -L.impFaceZ - 0.008],
        [0.76, 1.06, -L.impFaceZ - 0.008],
        [-0.36, L.doorH + 0.44, -L.impFaceZ - 0.008],
        [0.34, L.doorH + 0.38, -L.impFaceZ - 0.008]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.14, 0.024, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // ---- 2. Sculpted Stone Imp Head Relief (Framing the Doorway Maw) ----
    const cranium = markNamedPart(makeMesh(
        'imp_cranium',
        makeSmoothBlob(0.42, { wSeg: 16, hSeg: 12, amp: 0.028, freq: 3.2, scaleX: 1.38, scaleY: 0.78, scaleZ: 0.64, seed: 17 }),
        matStone
    ));
    cranium.position.set(0, L.impCenterY + 0.14, L.impFaceZ + 0.02);
    animGroup.add(cranium);

    // Upper stone jaw / lip arch protruding cleanly above door top
    const upperLip = markNamedPart(makeMesh(
        'imp_upper_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.24, 0.16, 0.20, 0.028, 2, 2.4)),
        matStone
    ));
    upperLip.position.set(0, L.doorH + 0.06, L.impFaceZ + 0.08);
    animGroup.add(upperLip);

    // Forehead rune medallion + circular decal
    const medallion = markNamedPart(makeMesh(
        'imp_forehead_medallion',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.18, 0.044, 0.016, 1, 2.5)),
        matBrass
    ));
    medallion.position.set(0, L.impCenterY + 0.28, L.impFaceZ + 0.24);
    animGroup.add(medallion);
    mountSurfaceDecal('imp_rune_decal', medallion, matRuneDecal, [0.14, 0.14], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Furrowed V-shaped brow ridges, recessed sockets, glowing eyes, cheeks & pointed bat ears
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.105, 0.14, 0.024, 2, 2.3));
    const socketGeo = makeRoundedBox(0.19, 0.14, 0.09, 0.024, 1, 2.4);
    const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    const eyelidGeo = makeRoundedBox(0.14, 0.042, 0.08, 0.012, 1, 2.4);
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.34, 0.16, 0.030, 2, 2.4));
    const earPts = [[0, 0.12], [0.42, 0.22], [0.34, 0.02], [0.22, -0.10], [0, -0.09]];
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.10, 0.016, { axis: 'z', cornerRadius: 0.018 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const brow = markNamedPart(makeMesh(`imp_brow_${tag}`, browGeo, matTrim));
        brow.position.set(sgn * 0.23, L.impCenterY + 0.12, L.impFaceZ + 0.22);
        brow.rotation.z = sgn * 0.30;
        brow.rotation.y = -sgn * 0.18;
        animGroup.add(brow);

        const socket = makeMesh(`imp_eye_socket_${tag}`, socketGeo, matTrim);
        socket.position.set(sgn * 0.23, L.impCenterY + 0.02, L.impFaceZ + 0.18);
        socket.rotation.y = -sgn * 0.16;
        animGroup.add(socket);

        const eye = markNamedPart(makeMesh(`imp_eye_${tag}`, eyeGeo, matGlow, false));
        eye.position.set(sgn * 0.23, L.impCenterY + 0.02, L.impFaceZ + 0.215);
        eye.scale.set(1.15, 0.82, 0.85);
        animGroup.add(eye);

        const lid = makeMesh(`imp_eyelid_${tag}`, eyelidGeo, matStone);
        lid.position.set(sgn * 0.23, L.impCenterY - 0.036, L.impFaceZ + 0.235);
        lid.rotation.z = -sgn * 0.14;
        animGroup.add(lid);

        const cheek = makeMesh(`imp_cheek_${tag}`, cheekGeo, matStone);
        cheek.position.set(sgn * (L.doorW * 0.5 + 0.06), L.doorH - 0.06, L.impFaceZ + 0.07);
        cheek.rotation.z = -sgn * 0.12;
        animGroup.add(cheek);

        const ear = markNamedPart(makeMesh(`imp_ear_${tag}`, earGeo, matStone));
        ear.position.set(sgn * 0.44, L.impCenterY + 0.08, L.impFaceZ + 0.02);
        ear.rotation.y = sgn > 0 ? -0.22 : Math.PI + 0.22;
        ear.rotation.z = sgn * 0.08;
        animGroup.add(ear);
    }
    browGeo.dispose();
    socketGeo.dispose();
    eyeGeo.dispose();
    eyelidGeo.dispose();
    cheekGeo.dispose();
    earGeo.dispose();

    // Sculpted hooked imp nose
    const nosePts = [[0, 0.11], [0.095, -0.09], [0, -0.12], [-0.095, -0.09]];
    const noseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nosePts, 0.16, 0.018, { axis: 'z', cornerRadius: 0.016 }));
    const nose = markNamedPart(makeMesh('imp_nose', noseGeo, matTrim));
    nose.position.set(0, L.impCenterY - 0.04, L.impFaceZ + 0.22);
    nose.rotation.x = -0.18;
    animGroup.add(nose);
    noseGeo.dispose();

    // Sculpted upper fangs descending from upper lip (strictly clear of swinging door leaves)
    const fangLathePairs = [[0, 0], [0.044, 0], [0.038, -0.045], [0.020, -0.11], [0, -0.155]];
    const fangGeo = makeFaceted(makeLatheProfile(fangLathePairs, 8));
    const fangSpecs = [
        { x: -0.34, s: 1.15 },
        { x: -0.14, s: 0.78 },
        { x: 0.14, s: 0.78 },
        { x: 0.34, s: 1.15 }
    ];
    for (let i = 0; i < fangSpecs.length; i++) {
        const f = makeMesh(`imp_fang_${i + 1}`, fangGeo, matBone);
        f.position.set(fangSpecs[i].x, L.doorH + 0.03, L.impFaceZ + 0.155);
        f.scale.set(fangSpecs[i].s, fangSpecs[i].s, fangSpecs[i].s);
        animGroup.add(f);
    }
    fangGeo.dispose();

    // ---- 3. Optional Structure: Sweeping Imp Horns (clamped strictly inside |x| <= 0.88m) ----
    if (L.hasImpHorns) {
        const hornBandGeo = new THREE.TorusGeometry(0.062, 0.014, 6, 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hornPts = [
                [sgn * 0.28, L.impCenterY + 0.24, L.impFaceZ + 0.06],
                [sgn * 0.50, L.impCenterY + 0.34, L.impFaceZ + 0.14],
                [sgn * 0.70, L.impCenterY + 0.38, L.impFaceZ + 0.18],
                [sgn * 0.78, L.impCenterY + 0.50, L.impFaceZ + 0.12],
                [sgn * 0.68, L.impCenterY + 0.60, L.impFaceZ + 0.04]
            ];
            const hornRadii = [L.rHornBase, 0.064, 0.050, 0.032, 0.010];
            const hornGeo = makeTaperedTube(hornPts, hornRadii, 12, 8, { profile: 'round', capEnds: true });
            const horn = markNamedPart(makeMesh(`imp_horn_${tag}`, hornGeo, matBone));
            animGroup.add(horn);
            hornGeo.dispose();

            const band = makeMesh(`imp_horn_band_${tag}`, hornBandGeo, matIron);
            band.position.set(sgn * 0.44, L.impCenterY + 0.31, L.impFaceZ + 0.12);
            band.rotation.y = sgn * 1.15;
            band.rotation.x = 0.25;
            animGroup.add(band);
        }
        hornBandGeo.dispose();
    }

    // ---- 4. Optional Structure: Flanking Iron Brazier Sconces (clamped strictly inside |x| <= 0.88m) ----
    if (L.hasBrazierSconces) {
        const bowlPairs = [[0, 0], [0.045, 0], [0.095, 0.06], [0.105, 0.11], [0.082, 0.11], [0.068, 0.055], [0, 0.055]];
        const bowlGeo = makeLatheProfile(bowlPairs, 10);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));
        const bracketGeo = makeRoundedBox(0.065, 0.18, 0.16, 0.010, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.77;
            const by = 1.48;
            const bz = L.impFaceZ + 0.08;

            const bracket = makeMesh(`brazier_bracket_${tag}`, bracketGeo, matIron);
            bracket.position.set(bx, by - 0.06, bz - 0.03);
            animGroup.add(bracket);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, by, bz + 0.03);
            animGroup.add(bowl);

            const ember = markNamedPart(makeMesh(`brazier_ember_${tag}`, emberGeo, matGlow, false));
            ember.position.set(bx, by + 0.12, bz + 0.03);
            ember.scale.set(1.0, 1.25, 1.0);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        bracketGeo.dispose();
    }

    // ---- 5. Articulated Double-Leaf Dungeon Doors (Zeroed Pivots + Offset Group Preview) ----
    const leafW = (L.doorW - 0.08 - L.leafGap) * 0.5;
    const leafH = L.doorH - 0.07;
    const maxOpenRad = 1.55;
    const openRad = openAmount * maxOpenRad;

    const leafGeo = makeRoundedBox(leafW, leafH, L.doorThick, 0.010, 2, 2.4);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.04, 0.068, L.doorThick + 0.018, 0.008, 1, 2.6));
    const escutcheonGeo = makeRoundedBox(0.09, 0.11, L.doorThick + 0.022, 0.012, 1, 2.5);
    const knockerRingGeo = new THREE.TorusGeometry(L.rRing, 0.011, 6, 12);
    const rivetGeo = new THREE.SphereGeometry(0.014, 6, 5);

    const doorSides = [
        { tag: 'l', pivotX: -L.doorW * 0.5 + 0.04, leafDir: 1, limits: [-100, 0], rotY: -openRad },
        { tag: 'r', pivotX: L.doorW * 0.5 - 0.04, leafDir: -1, limits: [0, 100], rotY: openRad }
    ];

    for (const side of doorSides) {
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side.tag}_pivot`, animGroup, [side.pivotX, 0.052, L.impFaceZ - 0.03], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: side.limits },
            defaultOpenRatio: openAmount
        }));

        const doorOff = makeOffsetGroup(doorPivot, `door_${side.tag}_open_offset`, { rot: [0, side.rotY, 0] });
        const midX = side.leafDir * (leafW * 0.5);

        const leaf = markNamedPart(makeMesh(`door_leaf_${side.tag}`, leafGeo, matWood));
        leaf.position.set(midX, leafH * 0.5, 0);
        doorOff.add(leaf);

        for (const [si, sy] of [0.24, 0.94, 1.62].entries()) {
            const strap = makeMesh(`door_strap_${side.tag}_${si + 1}`, strapGeo, matIron);
            strap.position.set(midX, sy, 0);
            doorOff.add(strap);

            for (const rxFrac of [0.22, 0.78]) {
                const rivetF = makeMesh(`door_rivet_${side.tag}_${si + 1}_${rxFrac > 0.5 ? 'o' : 'i'}`, rivetGeo, matBrass);
                rivetF.position.set(side.leafDir * (leafW * rxFrac), sy, L.doorThick * 0.5 + 0.010);
                doorOff.add(rivetF);
            }
        }

        const handleX = side.leafDir * (leafW * 0.74);
        const escutcheon = makeMesh(`door_escutcheon_${side.tag}`, escutcheonGeo, matIron);
        escutcheon.position.set(handleX, 0.94, 0);
        doorOff.add(escutcheon);

        for (const [zfIdx, zSign] of [1, -1].entries()) {
            const ring = makeMesh(`door_knocker_${side.tag}_${zfIdx === 0 ? 'front' : 'back'}`, knockerRingGeo, matBrass);
            ring.position.set(handleX, 0.89, zSign * (L.doorThick * 0.5 + 0.022));
            doorOff.add(ring);
        }
    }
    leafGeo.dispose();
    strapGeo.dispose();
    escutcheonGeo.dispose();
    knockerRingGeo.dispose();
    rivetGeo.dispose();

    // ---- 6. Standard Sockets & Walk-Through Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0.06, -0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierNodes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
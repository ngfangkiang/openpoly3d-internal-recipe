// Asset: garden_fork | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'garden_fork',
    name: 'Artisan Garden Fork',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'farming_tool', 'energy_core'],
    sceneTags: ['tool', 'garden_fork', 'pitchfork', 'farm', 'gardening', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'heritage_brass', options: ['heritage_brass', 'forged_iron', 'botanical_copper'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.54, max: 0.90, step: 0.06 },
        tineLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.05 },
        tineCount: { type: 'select', group: 'structure', default: '4', options: ['3', '4', '5'] },
        hasFootTread: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Digging Fork', values: { finish: 'heritage_brass', shaftLength: 0.72, tineLength: 0.34, tineCount: '4', hasFootTread: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Border Hand Fork', values: { finish: 'botanical_copper', shaftLength: 0.54, tineLength: 0.24, tineCount: '3', hasFootTread: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy 5-Tine Pitchfork', values: { finish: 'forged_iron', shaftLength: 0.90, tineLength: 0.44, tineCount: '5', hasFootTread: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Grove Fork', values: { finish: 'heritage_brass', shaftLength: 0.78, tineLength: 0.36, tineCount: '4', hasFootTread: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: '3-Tine Cultivator', values: { finish: 'forged_iron', shaftLength: 0.66, tineLength: 0.38, tineCount: '3', hasFootTread: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['garden_spade', 'wooden_wheelbarrow', 'watering_can', 'potting_workbench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, wrapRibbonOnSurface,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['heritage_brass', 'forged_iron', 'botanical_copper'], 'heritage_brass');
    const shaftLength = clamp(options.shaftLength, 0.54, 0.90, 0.72);
    const tineLength = clamp(options.tineLength, 0.24, 0.44, 0.34);
    const tineCountStr = pick(String(options.tineCount ?? '4'), ['3', '4', '5'], '4');
    const nTines = parseInt(tineCountStr, 10);
    const hasFootTread = options.hasFootTread !== undefined ? Boolean(options.hasFootTread) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, shaftLength, tineLength, tineCount: tineCountStr, hasFootTread, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        heritage_brass: { wood: '#9C6B3F', steel: '#BCC8D4', iron: '#3A414A', accentMetal: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C' },
        forged_iron: { wood: '#6E4726', steel: '#9AA6B4', iron: '#2C313A', accentMetal: '#8E99A8', leather: '#422B1B', glow: '#00E5FF' },
        botanical_copper: { wood: '#AD7B4C', steel: '#C8D2DC', iron: '#3C4644', accentMetal: '#C97848', leather: '#634027', glow: '#56E39F' }
    };
    const pal = PALETTES[finish] || PALETTES.heritage_brass;

    const shaftLen = shaftLength * S;
    const tineLen = tineLength * S;
    const tineSpacing = (nTines === 5 ? 0.056 : nTines === 4 ? 0.062 : 0.072) * S;
    const halfSpan = ((nTines - 1) * tineSpacing) * 0.5 + 0.034 * S;
    const shaftBotY = -0.34 * shaftLen;
    const shaftTopY = 0.66 * shaftLen;

    const L = strictLayout({
        S,
        nTines,
        hasFootTread,
        shaftLen,
        shaftBotY,
        shaftTopY,
        rShaft: 0.021 * S,
        rShaftGrip: 0.0235 * S,
        gripHalfLen: 0.095 * S,
        dHalfW: 0.078 * S,
        dGripY: shaftBotY - 0.145 * S,
        rDGrip: 0.019 * S,
        socketH: 0.105 * S,
        rSocketTop: 0.030 * S,
        shoulderY: shaftTopY + 0.088 * S,
        shoulderThickX: 0.044 * S,
        halfSpan,
        tineSpacing,
        tineLen,
        rTineBase: 0.0135 * S,
        rTineMid: 0.0105 * S,
        rTineTip: 0.0042 * S,
        tineScoopX: 0.024 * S
    });

    const matWood = makeMat('mat_fork_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: 'subtle' });
    const matSteel = makeMat('mat_fork_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle' });
    const matIron = makeMat('mat_fork_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, weathering: 'subtle' });
    const matBrass = makeMat('mat_fork_brass', 'metal_hardware', { color: pal.accentMetal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_fork_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matGem = makeMat('mat_fork_gem', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.heritage_brass;
        if (matByName.mat_fork_wood) matByName.mat_fork_wood.color.set(p.wood);
        if (matByName.mat_fork_steel) matByName.mat_fork_steel.color.set(p.steel);
        if (matByName.mat_fork_iron) matByName.mat_fork_iron.color.set(p.iron);
        if (matByName.mat_fork_brass) matByName.mat_fork_brass.color.set(p.accentMetal);
        if (matByName.mat_fork_leather) matByName.mat_fork_leather.color.set(p.leather);
        if (matByName.mat_fork_gem) {
            matByName.mat_fork_gem.color.set(p.glow);
            setDayEmissive(matByName.mat_fork_gem, p.glow, 0.22);
            setNightEmissive(matByName.mat_fork_gem, p.glow, 1.45);
        }
    });

    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY - 0.015 * S],
        [L.rShaft * 0.92, L.shaftBotY - 0.015 * S],
        [L.rShaft, L.shaftBotY + 0.03 * S],
        [L.rShaft * 0.98, -L.gripHalfLen - 0.02 * S],
        [L.rShaftGrip, -L.gripHalfLen * 0.5],
        [L.rShaftGrip * 1.04, 0],
        [L.rShaftGrip, L.gripHalfLen * 0.5],
        [L.rShaft * 0.98, L.gripHalfLen + 0.02 * S],
        [L.rShaft * 1.04, L.shaftTopY - 0.04 * S],
        [L.rShaft * 1.08, L.shaftTopY + 0.015 * S],
        [0, L.shaftTopY + 0.015 * S]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('fork_wood_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (_y, t) => L.rShaftGrip * (1.0 + 0.04 * Math.sin(t * Math.PI)),
        -L.gripHalfLen, L.gripHalfLen,
        { turns: 6.5, samples: 84, thickness: 0.0045 * S, width: 0.024 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    const wrapMesh = markNamedPart(makeMesh('fork_grip_wrap', wrapGeo, matLeather));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rShaft * 1.18, -0.014 * S], [L.rShaft * 1.32, -0.008 * S],
        [L.rShaft * 1.32, 0.008 * S], [L.rShaft * 1.18, 0.014 * S], [0, 0.014 * S]
    ], 16);
    for (const [tag, yPos] of [['bot', -L.gripHalfLen - 0.006 * S], ['top', L.gripHalfLen + 0.006 * S]]) {
        const col = makeMesh(`fork_grip_collar_${tag}`, collarGeo, matBrass);
        col.position.set(0, yPos, 0);
        animGroup.add(col);
    }
    collarGeo.dispose();

    const dFerruleGeo = makeLatheProfile([
        [0, L.shaftBotY - 0.036 * S],
        [L.rShaft * 1.16, L.shaftBotY - 0.036 * S],
        [L.rShaft * 1.34, L.shaftBotY - 0.018 * S],
        [L.rShaft * 1.24, L.shaftBotY + 0.038 * S],
        [L.rShaft * 1.14, L.shaftBotY + 0.046 * S],
        [0, L.shaftBotY + 0.046 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('fork_dhandle_ferrule', dFerruleGeo, matIron)));
    dFerruleGeo.dispose();

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const armGeo = makeTaperedTube([
            [0, L.shaftBotY - 0.012 * S, sz * 0.014 * S],
            [0, L.shaftBotY - 0.056 * S, sz * (L.dHalfW * 0.86)],
            [0, L.shaftBotY - 0.105 * S, sz * (L.dHalfW * 1.02)],
            [0, L.dGripY - 0.004 * S, sz * (L.dHalfW * 0.96)]
        ], [0.014 * S, 0.0125 * S, 0.012 * S, 0.013 * S], 14, 10, {
            profile: 'd_trim', aspect: 0.82, normalHint: [1, 0, 0]
        });
        animGroup.add(markNamedPart(makeMesh(`fork_dhandle_arm_${tag}`, armGeo, matIron)));
        armGeo.dispose();
    }

    const dGripGeo = makeLatheProfile([
        [0, -L.dHalfW],
        [L.rDGrip * 0.92, -L.dHalfW],
        [L.rDGrip * 1.12, -L.dHalfW * 0.45],
        [L.rDGrip * 1.18, 0],
        [L.rDGrip * 1.12, L.dHalfW * 0.45],
        [L.rDGrip * 0.92, L.dHalfW],
        [0, L.dHalfW]
    ], 16);
    const dGripMesh = markNamedPart(makeMesh('fork_dhandle_grip_wood', dGripGeo, matWood));
    dGripMesh.rotation.x = Math.PI * 0.5;
    dGripMesh.position.set(0, L.dGripY, 0);
    animGroup.add(dGripMesh);
    dGripGeo.dispose();

    const dCapGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rDGrip * 1.18, -0.012 * S], [L.rDGrip * 1.24, 0.006 * S],
        [L.rDGrip * 0.72, 0.018 * S], [0, 0.020 * S]
    ], 14);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`fork_dhandle_cap_${sz > 0 ? 'f' : 'b'}`, dCapGeo, matBrass);
        cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        cap.position.set(0, L.dGripY, sz * (L.dHalfW - 0.002 * S));
        animGroup.add(cap);
    }
    dCapGeo.dispose();

    const headSocketGeo = makeLatheProfile([
        [0, L.shaftTopY - 0.042 * S],
        [L.rShaft * 1.24, L.shaftTopY - 0.042 * S],
        [L.rShaft * 1.34, L.shaftTopY + 0.010 * S],
        [L.rSocketTop * 1.08, L.shaftTopY + 0.056 * S],
        [L.rSocketTop * 1.18, L.shoulderY - 0.008 * S],
        [0, L.shoulderY - 0.008 * S]
    ], 16);
    const headSocket = markNamedPart(makeMesh('fork_head_socket', headSocketGeo, matIron));
    animGroup.add(headSocket);
    headSocketGeo.dispose();

    const socketRingGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rSocketTop * 1.26, -0.012 * S], [L.rSocketTop * 1.36, 0],
        [L.rSocketTop * 1.26, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const socketRing = makeMesh('fork_socket_ring', socketRingGeo, matBrass);
    socketRing.position.set(0, L.shaftTopY + 0.024 * S, 0);
    animGroup.add(socketRing);
    socketRingGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.135 * S, 0.022 * S, 0.003 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const strap = makeMesh(`fork_tang_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        strap.position.set(sx * (L.rShaft * 1.02), L.shaftTopY - 0.072 * S, 0);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSocketTop * 2.15, 0.048 * S, 0.048 * S, 0.008 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('fork_maker_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.shaftTopY + 0.056 * S, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_fork_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accentMetal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#56A846';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.44, w * 0.14, h * 0.24, -0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.accentMetal;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BOTANICA', w * 0.5, h * 0.84, w - 40);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('fork_emblem_l', plaqueMesh, emblemMat, [0.038 * S, 0.038 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('fork_emblem_r', plaqueMesh, emblemMat, [0.038 * S, 0.038 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const hw = L.halfSpan;
    const shoulderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -0.016 * S], [-hw * 0.58, -0.024 * S], [0, -0.032 * S],
        [hw * 0.58, -0.024 * S], [hw, -0.016 * S], [hw * 1.03, 0.018 * S],
        [hw * 0.86, 0.026 * S], [hw * 0.28, 0.026 * S], [0, 0.036 * S],
        [-hw * 0.28, 0.026 * S], [-hw * 0.86, 0.026 * S], [-hw * 1.03, 0.018 * S]
    ], L.shoulderThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const shoulderMesh = markNamedPart(makeMesh('fork_shoulder_bar', shoulderGeo, matSteel));
    shoulderMesh.position.set(0, L.shoulderY, 0);
    animGroup.add(shoulderMesh);
    shoulderGeo.dispose();

    for (const sz of [-1, 1]) {
        const gussetGeo = makeTaperedTube([
            [0, L.shaftTopY + 0.045 * S, sz * 0.016 * S],
            [0, L.shoulderY - 0.026 * S, sz * (hw * 0.44)],
            [0, L.shoulderY - 0.008 * S, sz * (hw * 0.72)]
        ], [0.011 * S, 0.0095 * S, 0.0085 * S], 10, 8, { profile: 'd_trim', aspect: 0.85, normalHint: [1, 0, 0] });
        animGroup.add(makeMesh(`fork_yoke_gusset_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matIron));
        gussetGeo.dispose();
    }

    const rRivet = 0.0075 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        for (const [idx, yRiv] of [L.shaftTopY - 0.045 * S, L.shaftTopY - 0.105 * S].entries()) {
            const riv = makeMesh(`fork_tang_rivet_${side}_${idx}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rShaft * 1.24), yRiv, 0);
            animGroup.add(riv);
        }
        const dRiv = makeMesh(`fork_dferrule_rivet_${side}`, rivetGeo, matBrass);
        dRiv.position.set(sx * (L.rShaft * 1.24), L.shaftBotY + 0.014 * S, 0);
        animGroup.add(dRiv);
        for (const sz of [-1, 1]) {
            const sRiv = makeMesh(`fork_shoulder_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            sRiv.position.set(sx * (L.shoulderThickX * 0.50), L.shoulderY + 0.002 * S, sz * (hw * 0.62));
            animGroup.add(sRiv);
        }
    }
    rivetGeo.dispose();

    if (L.hasFootTread) {
        const treadW = L.shoulderThickX * 0.90;
        const treadD = hw * 0.48;
        const treadGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            treadW, 0.018 * S, treadD, 0.005 * S, 0.005 * S, 0.003 * S, { upAxis: '+y' }
        ));
        for (const sz of [-1, 1]) {
            const tread = markNamedPart(makeMesh(`fork_foot_tread_${sz > 0 ? 'f' : 'b'}`, treadGeo, matIron));
            tread.position.set(0, L.shoulderY + 0.025 * S, sz * (hw * 0.54));
            animGroup.add(tread);
        }
        treadGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const hangRing = makeMesh('fork_lanyard_ring', ringGeo, matBrass);
        hangRing.position.set(0, L.dGripY - L.rDGrip * 1.25, 0);
        animGroup.add(hangRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.dGripY - L.rDGrip * 1.45, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('fork_leather_lanyard', [
            [0, 0, 0], [0.006 * S, -0.055 * S, -0.008 * S], [0.010 * S, -0.115 * S, -0.012 * S]
        ], [0.011 * S, 0.015 * S, 0.007 * S], matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderThickX * 1.14, 0.040 * S, 0.044 * S, 0.008 * S, 2, 2.4));
    const bezel = makeMesh('fork_core_bezel', bezelGeo, matBrass);
    bezel.position.set(0, L.shoulderY + 0.006 * S, 0);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.shoulderY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0)));
    corePivot.add(makeMesh('fork_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderThickX * 0.72, 0.026 * S, 0.030 * S, 0.006 * S, 2, 2.4));
    for (let i = 0; i < L.nTines; i++) {
        const zPos = (i - (L.nTines - 1) * 0.5) * L.tineSpacing;
        const bolster = makeMesh(`fork_tine_bolster_${i}`, bolsterGeo, matIron);
        bolster.position.set(0, L.shoulderY + 0.022 * S, zPos);
        animGroup.add(bolster);

        const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, L.shoulderY + 0.012 * S, zPos],
            [L.tineScoopX * 0.52, L.shoulderY + L.tineLen * 0.34, zPos],
            [L.tineScoopX, L.shoulderY + L.tineLen * 0.70, zPos],
            [L.tineScoopX * 0.82, L.shoulderY + L.tineLen, zPos]
        ], [L.rTineBase, L.rTineMid, L.rTineMid * 0.74, L.rTineTip], 14, 8, {
            profile: 'rect', aspect: 0.72, squareness: 0.55, normalHint: [0, 0, 1]
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh(`fork_tine_${i}`, tineGeo, matSteel)));
        tineGeo.dispose();
    }
    bolsterGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.dGripY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [L.tineScoopX * 0.82, L.shoulderY + L.tineLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_garden_fork_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
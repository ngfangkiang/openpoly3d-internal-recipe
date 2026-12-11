// Asset: double_barrel_super_shotgun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi break-action double-barrel super shotgun with prismatic recoil slide & optional underbarrel grapple hook.
export const meta = {
    id: 'double_barrel_super_shotgun',
    name: 'Double Barrel Super Shotgun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'break_action', 'recoil_slide'],
    sceneTags: ['weapon', 'shotgun', 'super_shotgun', 'double_barrel', 'ranged', 'firearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'slayer_walnut', options: ['slayer_walnut', 'blued_tactical', 'gilded_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.58, step: 0.04 },
        stockStyle: { type: 'select', group: 'structure', default: 'sawed_off', options: ['sawed_off', 'full_stock'] },
        hasUnderbarrelHook: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Slayer Sawed-Off', values: { finish: 'slayer_walnut', accentColor: '', barrelLength: 0.44, stockStyle: 'sawed_off', hasUnderbarrelHook: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Coach Gun', values: { finish: 'blued_tactical', accentColor: '', barrelLength: 0.34, stockStyle: 'sawed_off', hasUnderbarrelHook: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Gilded Hunter', values: { finish: 'gilded_relic', accentColor: '', barrelLength: 0.58, stockStyle: 'full_stock', hasUnderbarrelHook: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hellfire Night Mode', values: { finish: 'slayer_walnut', accentColor: '#FF5A1F', barrelLength: 0.48, stockStyle: 'sawed_off', hasUnderbarrelHook: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Field Stock', values: { finish: 'blued_tactical', accentColor: '#00E5FF', barrelLength: 0.50, stockStyle: 'full_stock', hasUnderbarrelHook: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['shotgun_shell_crate', 'tactical_ammo_bandolier', 'combat_chainsaw_blade', 'armored_slayer_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['slayer_walnut', 'blued_tactical', 'gilded_relic'], 'slayer_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.34, 0.58, 0.44);
    const stockStyle = pick(options.stockStyle, ['sawed_off', 'full_stock'], 'sawed_off');
    const hasUnderbarrelHook = options.hasUnderbarrelHook !== undefined ? Boolean(options.hasUnderbarrelHook) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, stockStyle, hasUnderbarrelHook, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: finish === 'gilded_relic' ? 'legendary' : 'epic' });

    const PALETTES = {
        slayer_walnut: { barrel: '#5E6874', core: '#2E343D', brass: '#D4A24C', wood: '#8B5630', leather: '#4C2E1B', rubber: '#262A30', shell: '#C93B4B', glow: '#FF7A24' },
        blued_tactical: { barrel: '#3E4856', core: '#242932', brass: '#9AA7B8', wood: '#3A414A', leather: '#2D323A', rubber: '#1F2329', shell: '#2F6FD6', glow: '#00E5FF' },
        gilded_relic: { barrel: '#9BA8B8', core: '#323640', brass: '#E2B454', wood: '#6E3B22', leather: '#5A3420', rubber: '#2B2523', shell: '#B8323F', glow: '#FFB833' }
    };
    const pal = PALETTES[finish] || PALETTES.slayer_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isFullStock = stockStyle === 'full_stock';
    const bLen = barrelLength * S;
    const hingeZ = 0.205 * S;
    const L = strictLayout({
        S,
        barrelLen: bLen,
        rBarrelOuter: 0.0245 * S,
        rBarrelInner: 0.0165 * S,
        barrelOffsetX: 0.026 * S,
        barrelY: 0.132 * S,
        receiverW: 0.098 * S,
        receiverH: 0.106 * S,
        receiverLen: 0.192 * S,
        receiverY: 0.108 * S,
        receiverZ: 0.114 * S,
        hingeY: 0.072 * S,
        hingeZ,
        muzzleZ: hingeZ + bLen,
        forendW: 0.108 * S,
        forendH: 0.056 * S,
        forendLen: Math.min(bLen * 0.56, 0.245 * S),
        rGrip: 0.025 * S,
        rShell: 0.0115 * S,
        shellLen: 0.062 * S,
        recoilStroke: 0.048 * S,
        isFullStock,
        hasUnderbarrelHook
    });

    const matBarrel = makeMat('mat_ssg_barrel', 'metal_hardware', { color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset });
    const matCore = makeMat('mat_ssg_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, weathering: 'subtle' });
    const matBrass = makeMat('mat_ssg_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_ssg_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matLeather = makeMat('mat_ssg_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_ssg_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matShell = makeMat('mat_ssg_shell', 'primary_surface', { color: pal.shell, roughness: 0.34, metalness: 0.06 });
    const matGlow = makeMat('mat_ssg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const crestMat = makeCanvasDecal('mat_ssg_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.76, h * 0.50);
        ctx2d.lineTo(w * 0.62, h * 0.50);
        ctx2d.lineTo(w * 0.62, h * 0.82);
        ctx2d.lineTo(w * 0.38, h * 0.82);
        ctx2d.lineTo(w * 0.38, h * 0.50);
        ctx2d.lineTo(w * 0.24, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('12G-SSG', w * 0.5, h * 0.92, w - 40);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.slayer_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ssg_barrel) matByName.mat_ssg_barrel.color.set(p.barrel);
        if (matByName.mat_ssg_core) matByName.mat_ssg_core.color.set(p.core);
        if (matByName.mat_ssg_brass) matByName.mat_ssg_brass.color.set(p.brass);
        if (matByName.mat_ssg_wood) matByName.mat_ssg_wood.color.set(p.wood);
        if (matByName.mat_ssg_leather) matByName.mat_ssg_leather.color.set(p.leather);
        if (matByName.mat_ssg_shell) matByName.mat_ssg_shell.color.set(p.shell);
        if (matByName.mat_ssg_glow) {
            matByName.mat_ssg_glow.color.set(g);
            setDayEmissive(matByName.mat_ssg_glow, g, 0.32);
            setNightEmissive(matByName.mat_ssg_glow, g, 1.55);
        }
    });

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const gripPts = [
        [0, -0.088 * S, -0.056 * S],
        [0, -0.042 * S, -0.024 * S],
        [0, 0.0, 0.0],
        [0, 0.048 * S, 0.022 * S],
        [0, 0.086 * S, 0.046 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, [L.rGrip * 1.18, L.rGrip * 1.02, L.rGrip, L.rGrip * 1.04, L.rGrip * 1.24], 16, 12, {
        profile: 'round', capEnds: true
    });
    const gripMesh = markNamedPart(makeMesh('shotgun_pistol_grip', gripGeo, matWood));
    recoilPivot.add(gripMesh);
    gripGeo.dispose();

    const wrapPts = [
        [0, -0.044 * S, -0.025 * S],
        [0, 0.0, 0.0],
        [0, 0.044 * S, 0.020 * S]
    ];
    const wrapGeo = makeTaperedTube(wrapPts, [L.rGrip * 1.12, L.rGrip * 1.10, L.rGrip * 1.12], 12, 12, {
        profile: 'round', capEnds: true
    });
    recoilPivot.add(makeMesh('shotgun_grip_wrap', wrapGeo, matLeather));
    wrapGeo.dispose();

    if (L.isFullStock) {
        const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.335 * S, -0.118 * S], [-0.042 * S, -0.072 * S], [0.036 * S, 0.055 * S],
            [0.036 * S, 0.122 * S], [-0.055 * S, 0.104 * S], [-0.335 * S, 0.068 * S]
        ], 0.054 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.10);
        const stockMesh = markNamedPart(makeMesh('shotgun_full_stock', stockGeo, matWood));
        recoilPivot.add(stockMesh);
        stockGeo.dispose();

        const padGeo = makeRoundedBox(0.058 * S, 0.194 * S, 0.034 * S, 0.010 * S, 2, 2.5);
        const padMesh = markNamedPart(makeMesh('shotgun_recoil_pad', padGeo, matRubber));
        padMesh.position.set(0, -0.025 * S, -0.344 * S);
        recoilPivot.add(padMesh);
        padGeo.dispose();

        const slingLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
        const slingLoop = makeMesh('stock_sling_swivel', slingLoopGeo, matBrass);
        slingLoop.position.set(0, -0.118 * S, -0.275 * S);
        slingLoop.rotation.y = Math.PI * 0.5;
        recoilPivot.add(slingLoop);
        slingLoopGeo.dispose();
    } else {
        const stubPts = [
            [0, -0.116 * S, -0.128 * S],
            [0, -0.098 * S, -0.088 * S],
            [0, -0.076 * S, -0.044 * S]
        ];
        const stubGeo = makeTaperedTube(stubPts, [0.036 * S, 0.032 * S, 0.028 * S], 10, 12, { profile: 'round', capEnds: true });
        const stubMesh = markNamedPart(makeMesh('shotgun_sawed_pommel', stubGeo, matWood));
        recoilPivot.add(stubMesh);
        stubGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, -0.014 * S], [0.038 * S, -0.012 * S], [0.040 * S, 0.004 * S], [0.034 * S, 0.016 * S], [0, 0.016 * S]
        ], 14);
        const capMesh = makeMesh('shotgun_pommel_cap', capGeo, matBrass);
        capMesh.position.set(0, -0.118 * S, -0.132 * S);
        capMesh.rotation.x = Math.PI * 0.38;
        recoilPivot.add(capMesh);
        capGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
        const lanyardRing = makeMesh('shotgun_lanyard_ring', ringGeo, matCore);
        lanyardRing.position.set(0, -0.134 * S, -0.146 * S);
        lanyardRing.rotation.y = Math.PI * 0.5;
        recoilPivot.add(lanyardRing);
        ringGeo.dispose();
    }

    const receiverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.020 * S, 0.054 * S], [0.212 * S, 0.056 * S], [0.214 * S, 0.162 * S],
        [0.076 * S, 0.164 * S], [0.018 * S, 0.132 * S]
    ], L.receiverW, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const receiverMesh = markNamedPart(makeMesh('shotgun_receiver', receiverGeo, matCore));
    recoilPivot.add(receiverMesh);
    receiverGeo.dispose();

    const plateRGeo = makeRecessedPanel(0.014 * S, 0.072 * S, 0.128 * S, 0.012 * S, 0.007 * S, 0.004 * S, { upAxis: '-x' });
    const plateR = markNamedPart(makeMesh('receiver_sideplate_r', plateRGeo, matBarrel));
    plateR.position.set(-L.receiverW * 0.5 - 0.003 * S, L.receiverY + 0.004 * S, L.receiverZ + 0.006 * S);
    recoilPivot.add(plateR);
    plateRGeo.dispose();

    mountSurfaceDecal('receiver_crest_decal', plateR, crestMat, [0.056 * S, 0.056 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.007 * S, parent: recoilPivot
    });

    const plateLGeo = makeRecessedPanel(0.014 * S, 0.072 * S, 0.128 * S, 0.012 * S, 0.007 * S, 0.004 * S, { upAxis: '+x' });
    const plateL = makeMesh('receiver_sideplate_l', plateLGeo, matBarrel);
    plateL.position.set(L.receiverW * 0.5 + 0.003 * S, L.receiverY + 0.004 * S, L.receiverZ + 0.006 * S);
    recoilPivot.add(plateL);
    plateLGeo.dispose();

    const saddleBackGeo = makeRoundedBox(0.014 * S, 0.058 * S, 0.126 * S, 0.005 * S, 2, 2.4);
    const saddleBack = markNamedPart(makeMesh('side_saddle_carrier', saddleBackGeo, matLeather));
    saddleBack.position.set(L.receiverW * 0.5 + 0.014 * S, L.receiverY + 0.004 * S, L.receiverZ + 0.004 * S);
    recoilPivot.add(saddleBack);
    saddleBackGeo.dispose();

    const shellHullGeo = makeLatheProfile([
        [0, 0], [L.rShell, 0], [L.rShell, L.shellLen * 0.72], [L.rShell * 0.86, L.shellLen * 0.74], [0, L.shellLen * 0.74]
    ], 10);
    const shellBrassGeo = makeLatheProfile([
        [0, -0.002 * S], [L.rShell * 1.12, -0.002 * S], [L.rShell * 1.12, 0.004 * S],
        [L.rShell * 1.03, 0.004 * S], [L.rShell * 1.03, L.shellLen * 0.28], [0, L.shellLen * 0.28]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const sz = L.receiverZ - 0.036 * S + i * 0.027 * S;
        const sx = L.receiverW * 0.5 + 0.025 * S;
        const hull = makeMesh(`saddle_shell_hull_${i + 1}`, shellHullGeo, matShell);
        hull.position.set(sx, L.receiverY - 0.018 * S, sz);
        recoilPivot.add(hull);
        const rim = makeMesh(`saddle_shell_brass_${i + 1}`, shellBrassGeo, matBrass);
        rim.position.set(sx, L.receiverY - 0.028 * S, sz);
        recoilPivot.add(rim);
    }

    const tangLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.036 * S], [0.012 * S, -0.036 * S], [0.016 * S, 0.024 * S], [-0.016 * S, 0.024 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const tangLever = markNamedPart(makeMesh('break_action_lever', tangLeverGeo, matBrass));
    tangLever.position.set(0, 0.168 * S, 0.068 * S);
    recoilPivot.add(tangLever);
    tangLeverGeo.dispose();

    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, 0.0], [0.014 * S, 0.0], [0.018 * S, 0.032 * S],
        [-0.014 * S, 0.044 * S], [-0.036 * S, 0.036 * S], [-0.022 * S, 0.020 * S]
    ], 0.014 * S, 0.0035 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (const side of [-1, 1]) {
        const ham = makeMesh(`shotgun_hammer_${side > 0 ? 'l' : 'r'}`, hammerGeo, matBrass);
        ham.position.set(side * 0.024 * S, 0.156 * S, 0.106 * S);
        recoilPivot.add(ham);
    }
    hammerGeo.dispose();

    const tgGeo = makeTaperedTube([
        [0, 0.056 * S, 0.016 * S], [0, 0.008 * S, 0.034 * S],
        [0, 0.004 * S, 0.082 * S], [0, 0.014 * S, 0.126 * S], [0, 0.056 * S, 0.138 * S]
    ], 0.010 * S, 16, 8, { profile: 'strap', aspect: 0.42, capEnds: true });
    recoilPivot.add(markNamedPart(makeMesh('shotgun_trigger_guard', tgGeo, matCore)));
    tgGeo.dispose();

    const trigGeo = makeBeveledExtrude([
        [-0.008 * S, 0], [0.006 * S, 0], [0.010 * S, 0.036 * S], [-0.004 * S, 0.036 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
    for (let i = 0; i < 2; i++) {
        const tr = makeMesh(`shotgun_trigger_${i + 1}`, trigGeo, matBrass);
        tr.position.set((i === 0 ? -0.005 : 0.005) * S, 0.024 * S, (0.068 + i * 0.022) * S);
        recoilPivot.add(tr);
    }
    trigGeo.dispose();

    const hingePinGeo = makeLatheProfile([
        [0, -0.058 * S], [0.016 * S, -0.056 * S], [0.016 * S, 0.056 * S], [0, 0.058 * S]
    ], 12);
    const hingePin = markNamedPart(makeMesh('break_hinge_pin', hingePinGeo, matBrass));
    hingePin.position.set(0, L.hingeY, L.hingeZ);
    hingePin.rotation.z = -Math.PI * 0.5;
    recoilPivot.add(hingePin);
    hingePinGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', recoilPivot, [0, 0.168 * S, 0.156 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    corePivot.add(makeMesh('breech_thermal_core', runeGeo, matGlow, false));
    runeGeo.dispose();

    const breakActionPivot = markNamedPart(mountPivotAtLocal('break_action_pivot', recoilPivot, [0, L.hingeY, L.hingeZ], {
        role: 'break_action_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 42] }, defaultOpenRatio: 0
    }));

    const localBarrelY = L.barrelY - L.hingeY;
    const boreDepth = 0.068 * S;
    const barrelProfile = [
        [0, -0.016 * S],
        [L.rBarrelOuter * 1.14, -0.016 * S],
        [L.rBarrelOuter * 1.14, 0.072 * S],
        [L.rBarrelOuter * 1.04, 0.088 * S],
        [L.rBarrelOuter, L.barrelLen - 0.012 * S],
        [L.rBarrelOuter * 1.06, L.barrelLen - 0.008 * S],
        [L.rBarrelOuter * 1.06, L.barrelLen],
        [L.rBarrelInner, L.barrelLen],
        [L.rBarrelInner, L.barrelLen - boreDepth],
        [0, L.barrelLen - boreDepth]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 18);
    for (const side of [-1, 1]) {
        const bMesh = markNamedPart(makeMesh(`shotgun_barrel_${side > 0 ? 'l' : 'r'}`, barrelGeo, matBarrel));
        bMesh.position.set(side * L.barrelOffsetX, localBarrelY, 0);
        bMesh.rotation.x = Math.PI * 0.5;
        breakActionPivot.add(bMesh);

        const chamberShell = makeMesh(`chamber_shell_${side > 0 ? 'l' : 'r'}`, shellBrassGeo, matBrass);
        chamberShell.position.set(side * L.barrelOffsetX, localBarrelY, -0.016 * S);
        chamberShell.rotation.x = Math.PI * 0.5;
        breakActionPivot.add(chamberShell);
    }
    barrelGeo.dispose();
    shellHullGeo.dispose();
    shellBrassGeo.dispose();

    const monoblocGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelOffsetX * 2 + L.rBarrelOuter * 2.25, L.rBarrelOuter * 2.35, 0.088 * S, 0.010 * S, 2, 2.5));
    const monobloc = markNamedPart(makeMesh('barrel_breech_monobloc', monoblocGeo, matCore));
    monobloc.position.set(0, localBarrelY, 0.028 * S);
    breakActionPivot.add(monobloc);
    monoblocGeo.dispose();

    const topRibGeo = makeRoundedBox(0.020 * S, 0.014 * S, L.barrelLen - 0.048 * S, 0.004 * S, 2, 2.4);
    const topRib = markNamedPart(makeMesh('barrel_top_rib', topRibGeo, matCore));
    topRib.position.set(0, localBarrelY + L.rBarrelOuter + 0.002 * S, L.barrelLen * 0.5 + 0.014 * S);
    breakActionPivot.add(topRib);
    topRibGeo.dispose();

    const underRibGeo = makeRoundedBox(0.024 * S, 0.022 * S, L.barrelLen - 0.040 * S, 0.005 * S, 2, 2.4);
    const underRib = makeMesh('barrel_under_rib', underRibGeo, matCore);
    underRib.position.set(0, localBarrelY - L.rBarrelOuter * 0.68, L.barrelLen * 0.5 + 0.010 * S);
    breakActionPivot.add(underRib);
    underRibGeo.dispose();

    const sightBaseGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.006 * S, 0.010 * S], [0, 0.010 * S]
    ], 10);
    const sightBase = makeMesh('front_sight_pedestal', sightBaseGeo, matBrass);
    sightBase.position.set(0, localBarrelY + L.rBarrelOuter + 0.008 * S, L.barrelLen - 0.026 * S);
    breakActionPivot.add(sightBase);
    sightBaseGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
    const frontBead = makeMesh('front_sight_bead', beadGeo, matGlow, false);
    frontBead.position.set(0, localBarrelY + L.rBarrelOuter + 0.021 * S, L.barrelLen - 0.026 * S);
    breakActionPivot.add(frontBead);
    beadGeo.dispose();

    const chokeW = L.barrelOffsetX * 2 + L.rBarrelOuter * 2.28;
    const chokeH = L.rBarrelOuter * 2.22;
    const chokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-chokeW * 0.5, -chokeH * 0.36], [-chokeW * 0.32, -chokeH * 0.52],
        [chokeW * 0.32, -chokeH * 0.52], [chokeW * 0.5, -chokeH * 0.36],
        [chokeW * 0.5, chokeH * 0.36], [chokeW * 0.32, chokeH * 0.52],
        [-chokeW * 0.32, chokeH * 0.52], [-chokeW * 0.5, chokeH * 0.36]
    ], 0.052 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const chokeMesh = markNamedPart(makeMesh('muzzle_choke_collar', chokeGeo, matCore));
    chokeMesh.position.set(0, localBarrelY, L.barrelLen - 0.036 * S);
    breakActionPivot.add(chokeMesh);
    chokeGeo.dispose();

    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forendW, L.forendH, L.forendLen, 0.014 * S, 2, 2.45));
    const forendMesh = markNamedPart(makeMesh('shotgun_forend_handguard', forendGeo, matWood));
    forendMesh.position.set(0, localBarrelY - L.rBarrelOuter - 0.012 * S, 0.022 * S + L.forendLen * 0.5);
    breakActionPivot.add(forendMesh);
    forendGeo.dispose();

    const gripRibGeo = makeRoundedBox(L.forendW + 0.008 * S, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`forend_grip_rib_${i + 1}`, gripRibGeo, matLeather);
        rib.position.set(0, localBarrelY - L.rBarrelOuter - 0.026 * S, 0.068 * S + i * (L.forendLen * 0.28));
        breakActionPivot.add(rib);
    }
    gripRibGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forendW + 0.010 * S, L.rBarrelOuter * 2.55, 0.024 * S, 0.006 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [idx, frac] of [0.22, 0.84].entries()) {
        const bz = 0.024 * S + L.forendLen * frac;
        const band = makeMesh(`barrel_brass_band_${idx + 1}`, bandGeo, matBrass);
        band.position.set(0, localBarrelY - 0.008 * S, bz);
        breakActionPivot.add(band);
        for (const side of [-1, 1]) {
            const riv = makeMesh(`band_rivet_${idx + 1}_${side > 0 ? 'l' : 'r'}`, rivetGeo, matCore);
            riv.position.set(side * (L.forendW * 0.5 + 0.006 * S), localBarrelY - 0.010 * S, bz);
            breakActionPivot.add(riv);
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    if (L.hasUnderbarrelHook) {
        const hookRailLen = Math.max(0.14 * S, L.barrelLen - 0.14 * S);
        const hookRailZ = 0.085 * S + hookRailLen * 0.5;
        const hookBaseY = localBarrelY - L.rBarrelOuter - 0.044 * S;

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.032 * S, hookRailLen, 0.008 * S, 2, 2.5));
        const railMesh = markNamedPart(makeMesh('underbarrel_hook_rail', railGeo, matCore));
        railMesh.position.set(0, hookBaseY, hookRailZ);
        breakActionPivot.add(railMesh);
        railGeo.dispose();

        const drumGeo = makeLatheProfile([
            [0, -0.028 * S], [0.024 * S, -0.026 * S], [0.020 * S, -0.016 * S],
            [0.020 * S, 0.016 * S], [0.024 * S, 0.026 * S], [0, 0.028 * S]
        ], 14);
        const drumMesh = markNamedPart(makeMesh('hook_winch_drum', drumGeo, matBrass));
        drumMesh.position.set(0, hookBaseY - 0.014 * S, hookRailZ - hookRailLen * 0.18);
        drumMesh.rotation.z = -Math.PI * 0.5;
        breakActionPivot.add(drumMesh);
        drumGeo.dispose();

        const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.042 * S, 0.012 * S], [0.026 * S, 0.010 * S], [0.056 * S, -0.006 * S],
            [0.036 * S, -0.042 * S], [0.006 * S, -0.050 * S], [0.018 * S, -0.024 * S],
            [-0.026 * S, -0.014 * S]
        ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.16);
        const hookTipAnchorZ = Math.min(L.barrelLen - 0.076 * S, hookRailZ + hookRailLen * 0.44);
        for (const side of [-1, 1]) {
            const tine = markNamedPart(makeMesh(`underbarrel_hook_tine_${side > 0 ? 'l' : 'r'}`, tineGeo, matBarrel));
            tine.position.set(side * 0.024 * S, hookBaseY - 0.008 * S, hookTipAnchorZ);
            breakActionPivot.add(tine);
        }
        tineGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', breakActionPivot, [0, localBarrelY - L.rBarrelOuter - 0.026 * S, 0.022 * S + L.forendLen * 0.5], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', breakActionPivot, [0, localBarrelY, L.barrelLen + 0.006 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shotgun_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: double_barrel_shotgun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)
export const meta = {
    id: 'double_barrel_shotgun',
    name: 'Double-Barrel Coach Shotgun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'break_action_hinge', 'recoil_slide'],
    sceneTags: ['weapon', 'firearm', 'shotgun', 'double_barrel', 'coach_gun', 'western', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'classic_walnut', options: ['classic_walnut', 'frontier_brass', 'tactical_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.34, max: 0.76, step: 0.06 },
        stockLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.18, max: 0.36, step: 0.03 },
        hasShellBandolier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frontier Coach Gun', values: { finish: 'classic_walnut', accentColor: '', barrelLength: 0.56, stockLength: 0.28, hasShellBandolier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sawed-Off Lupara', values: { finish: 'frontier_brass', accentColor: '', barrelLength: 0.34, stockLength: 0.18, hasShellBandolier: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Field Double', values: { finish: 'classic_walnut', accentColor: '', barrelLength: 0.76, stockLength: 0.36, hasShellBandolier: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Nightwatch Trench', values: { finish: 'tactical_steel', accentColor: '#00E5FF', barrelLength: 0.50, stockLength: 0.28, hasShellBandolier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Brass Outlaw Carbine', values: { finish: 'frontier_brass', accentColor: '#FF9E2C', barrelLength: 0.44, stockLength: 0.24, hasShellBandolier: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['frontier_revolver', 'shotgun_shell_box', 'wild_west_sheriff_hat', 'western_ammo_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['classic_walnut', 'frontier_brass', 'tactical_steel'], 'classic_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.34, 0.76, 0.56);
    const stockLength = clamp(options.stockLength, 0.18, 0.36, 0.28);
    const hasShellBandolier = options.hasShellBandolier !== undefined ? Boolean(options.hasShellBandolier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, stockLength, hasShellBandolier, nightMode, scale: S });

    inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'frontier_brass' ? 'legendary' : finish === 'tactical_steel' ? 'epic' : 'rare'
    });

    const PALETTES = {
        classic_walnut: {
            steel: '#464E59', brass: '#D4A24C', dark: '#2A2F36',
            wood: '#8C5832', leather: '#5A3A22', shell: '#C93B4B', glow: '#FF9E2C'
        },
        frontier_brass: {
            steel: '#5A626E', brass: '#E2B154', dark: '#2F2C2A',
            wood: '#6E4224', leather: '#4B2E1A', shell: '#B8343E', glow: '#FFAE38'
        },
        tactical_steel: {
            steel: '#3A424D', brass: '#9AA8B8', dark: '#22262C',
            wood: '#40454E', leather: '#2E323A', shell: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.classic_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLenS = barrelLength * S;
    const stockLenS = stockLength * S;
    const receiverZ = 0.115 * S;
    const receiverLen = 0.135 * S;
    const receiverY = 0.068 * S;
    const receiverH = 0.072 * S;
    const breechZ = receiverZ + receiverLen * 0.44;
    const hingeZ = breechZ + 0.012 * S;
    const hingeY = receiverY - 0.018 * S;
    const barrelY = receiverY + 0.022 * S;
    const muzzleZ = breechZ + barrelLenS;
    const forendLen = Math.min(barrelLenS * 0.56, 0.25 * S);

    const L = strictLayout({
        S,
        barrelLen: barrelLenS,
        stockLen: stockLenS,
        stockThickX: 0.056 * S,
        receiverZ,
        receiverY,
        receiverW: 0.086 * S,
        receiverH,
        receiverLen,
        receiverTopY: receiverY + receiverH * 0.5,
        breechZ,
        hingeZ,
        hingeY,
        barrelY,
        barrelSepX: 0.023 * S,
        rBarrel: 0.022 * S,
        rBore: 0.0145 * S,
        muzzleZ,
        forendLen,
        forendGripZ: breechZ + forendLen * 0.54,
        forendGripY: barrelY - 0.026 * S,
        rHinge: 0.012 * S,
        rShell: 0.0125 * S,
        recoilStroke: 0.036 * S
    });

    const matSteel = makeMat('mat_sg_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_sg_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matDark = makeMat('mat_sg_dark', 'metal_hardware', { color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matWood = makeMat('mat_sg_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_sg_leather', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather' });
    const matShell = makeMat('mat_sg_shell', 'cloth_accent', { color: pal.shell, roughness: 0.46, metalness: 0.05 });
    const matSight = makeMat('mat_sg_sight', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.classic_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sg_steel) matByName.mat_sg_steel.color.set(p.steel);
        if (matByName.mat_sg_brass) matByName.mat_sg_brass.color.set(p.brass);
        if (matByName.mat_sg_dark) matByName.mat_sg_dark.color.set(p.dark);
        if (matByName.mat_sg_wood) matByName.mat_sg_wood.color.set(p.wood);
        if (matByName.mat_sg_leather) matByName.mat_sg_leather.color.set(p.leather);
        if (matByName.mat_sg_shell) matByName.mat_sg_shell.color.set(p.shell);
        if (matByName.mat_sg_sight) {
            matByName.mat_sg_sight.color.set(g);
            setDayEmissive(matByName.mat_sg_sight, g, 0.30);
            setNightEmissive(matByName.mat_sg_sight, g, 1.55);
        }
    });

    // ---- 1. Grip & Buttstock (Anchored at grip-center [0, 0, 0]) ----
    const rearZ = -0.055 * S - L.stockLen;
    const buttTopY = 0.036 * S;
    const buttBotY = -0.098 * S - (L.stockLen - 0.18 * S) * 0.14;
    const stockPts = [
        [0.088 * S, 0.092 * S],
        [0.032 * S, 0.072 * S],
        [-0.028 * S, 0.038 * S],
        [rearZ + 0.04 * S, buttTopY + 0.008 * S],
        [rearZ, buttTopY],
        [rearZ - 0.012 * S, buttBotY],
        [rearZ + 0.055 * S, buttBotY + 0.016 * S],
        [-0.042 * S, -0.048 * S],
        [-0.012 * S, -0.046 * S],
        [0.034 * S, 0.014 * S],
        [0.088 * S, 0.028 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, L.stockThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.10);
    const stockMesh = markNamedPart(makeMesh('shotgun_wood_stock', stockGeo, matWood));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    // Sculpted leather grip wrap collar centered at [0, 0, 0]
    const gripWrapGeo = makeTaperedTube([
        [-0.028 * S, -0.022 * S, -0.032 * S].reverse(),
        [0, 0.002 * S, 0.004 * S],
        [0, 0.028 * S, 0.036 * S]
    ], [0.033 * S, 0.031 * S, 0.034 * S], 12, 12, { profile: 'round', capEnds: true });
    // Build grip collar via tilted rounded box + leather bands for clean zero-clipping wrap
    gripWrapGeo.dispose();
    const gripCollarGeo = makeRoundedBox(L.stockThickX + 0.014 * S, 0.054 * S, 0.074 * S, 0.014 * S, 2, 2.5);
    const gripCollar = markNamedPart(makeMesh('shotgun_grip_wrap', gripCollarGeo, matLeather));
    gripCollar.position.set(0, 0.004 * S, 0.0);
    gripCollar.rotation.x = -0.62;
    animGroup.add(gripCollar);
    gripCollarGeo.dispose();

    // Buttplate & rear sling swivel
    const buttH = buttTopY - buttBotY + 0.010 * S;
    const buttPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockThickX + 0.010 * S, buttH, 0.024 * S, 0.008 * S, 2, 2.5), 0.14);
    const buttPlate = markNamedPart(makeMesh('shotgun_buttplate', buttPlateGeo, matBrass));
    buttPlate.position.set(0, (buttTopY + buttBotY) * 0.5, rearZ - 0.010 * S);
    buttPlate.rotation.x = -0.09;
    animGroup.add(buttPlate);
    buttPlateGeo.dispose();

    const buttScrewGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sy of [-0.32, 0.32]) {
        const scr = makeMesh(`buttplate_rivet_${sy > 0 ? 'top' : 'bot'}`, buttScrewGeo, matDark);
        scr.position.set(0, (buttTopY + buttBotY) * 0.5 + sy * buttH, rearZ - 0.022 * S);
        animGroup.add(scr);
    }
    buttScrewGeo.dispose();

    const rearSwivelBaseGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const rearSwivelBase = makeMesh('stock_swivel_stud', rearSwivelBaseGeo, matBrass);
    rearSwivelBase.position.set(0, buttBotY + 0.006 * S, rearZ + 0.048 * S);
    animGroup.add(rearSwivelBase);
    rearSwivelBaseGeo.dispose();

    const swivelRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 6, 12);
    const rearSwivelRing = makeMesh('stock_swivel_ring', swivelRingGeo, matDark);
    rearSwivelRing.position.set(0, buttBotY - 0.008 * S, rearZ + 0.048 * S);
    rearSwivelRing.rotation.y = Math.PI * 0.5;
    animGroup.add(rearSwivelRing);

    // ---- 2. Recoil Slide Pivot (Prismatic -Z Slide) ----
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Boxlock Receiver Core
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverLen, 0.013 * S, 2, 2.55), 0.14);
    const receiverMesh = markNamedPart(makeMesh('shotgun_receiver', receiverGeo, matBrass));
    receiverMesh.position.set(0, L.receiverY, L.receiverZ);
    recoilSlidePivot.add(receiverMesh);
    receiverGeo.dispose();

    // Recessed Sideplates (+X and -X)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sidePlateGeo = makeRecessedPanel(0.012 * S, L.receiverH * 0.68, L.receiverLen * 0.78, 0.009 * S, 0.005 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const sidePlate = makeMesh(`receiver_sideplate_${tag}`, sidePlateGeo, matSteel);
        sidePlate.position.set(sx * (L.receiverW * 0.5 + 0.002 * S), L.receiverY, L.receiverZ - 0.004 * S);
        recoilSlidePivot.add(sidePlate);
        sidePlateGeo.dispose();
    }

    // 512px Receiver Engraving Crest Decal on both flanks
    const crestMat = makeCanvasDecal('mat_sg_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 28, w - 36, h - 56);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(46, h * 0.5);
        ctx2d.quadraticCurveTo(w * 0.25, h * 0.22, w * 0.5, h * 0.5);
        ctx2d.quadraticCurveTo(w * 0.75, h * 0.78, w - 46, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('12 GA', w * 0.5, h * 0.5, w - 80);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.40 });
    mountSurfaceDecal('receiver_crest_l', receiverMesh, crestMat, [0.095 * S, 0.042 * S], { face: '+x', surfaceOffset: 0.0085 * S, parent: recoilSlidePivot });
    mountSurfaceDecal('receiver_crest_r', receiverMesh, crestMat, [0.095 * S, 0.042 * S], { face: '-x', surfaceOffset: 0.0085 * S, parent: recoilSlidePivot });

    // Top Tang, Break-Action Release Lever & Tritium Rear Dot
    const tangGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.092 * S, 0.006 * S, 2, 2.4);
    const tangMesh = makeMesh('receiver_upper_tang', tangGeo, matSteel);
    tangMesh.position.set(0, L.receiverTopY - 0.004 * S, L.receiverZ - 0.072 * S);
    tangMesh.rotation.x = 0.26;
    recoilSlidePivot.add(tangMesh);
    tangGeo.dispose();

    const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, 0], [0.014 * S, 0], [0.009 * S, -0.056 * S], [0.022 * S, -0.068 * S],
        [0.018 * S, -0.082 * S], [-0.010 * S, -0.074 * S], [-0.012 * S, -0.052 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const leverMesh = markNamedPart(makeMesh('shotgun_break_lever', leverGeo, matDark));
    leverMesh.position.set(0, L.receiverTopY + 0.009 * S, L.receiverZ - 0.015 * S);
    recoilSlidePivot.add(leverMesh);
    leverGeo.dispose();

    const rearDotGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const rearDot = makeMesh('receiver_rear_sight_dot', rearDotGeo, matSight, false);
    rearDot.position.set(0, L.receiverTopY + 0.011 * S, L.receiverZ + 0.028 * S);
    recoilSlidePivot.add(rearDot);
    rearDotGeo.dispose();

    // Trigger Guard Loop & Twin Staggered Triggers
    const guardPts = [
        [0, 0.034 * S, 0.022 * S],
        [0, 0.004 * S, 0.028 * S],
        [0, -0.014 * S, 0.054 * S],
        [0, -0.012 * S, 0.098 * S],
        [0, 0.010 * S, 0.122 * S],
        [0, 0.038 * S, 0.128 * S]
    ];
    const trigGuardGeo = makeTaperedTube(guardPts, 0.0085 * S, 16, 10, { profile: 'strap', aspect: 1.6, normalHint: [1, 0, 0], capEnds: true });
    const trigGuard = markNamedPart(makeMesh('shotgun_trigger_guard', trigGuardGeo, matBrass));
    recoilSlidePivot.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [-0.004 * S, 0.018 * S], [0.007 * S, 0.018 * S], [0.005 * S, -0.010 * S],
        [-0.008 * S, -0.024 * S], [-0.014 * S, -0.018 * S], [-0.004 * S, -0.005 * S]
    ], 0.007 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 });
    for (const [idx, zOff] of [0.068 * S, 0.090 * S].entries()) {
        const trig = makeMesh(`shotgun_trigger_${idx === 0 ? 'rear' : 'front'}`, triggerGeo, matDark);
        trig.position.set((idx === 0 ? -1 : 1) * 0.004 * S, 0.018 * S, zOff);
        recoilSlidePivot.add(trig);
    }
    triggerGeo.dispose();

    // Twin External Cocking Hammers (Articulated Pivots)
    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * S, -0.012 * S], [0.012 * S, -0.010 * S], [0.015 * S, 0.024 * S],
        [0.006 * S, 0.044 * S], [-0.016 * S, 0.048 * S], [-0.020 * S, 0.036 * S], [-0.006 * S, 0.026 * S]
    ], 0.014 * S, 0.0035 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hPivot = markNamedPart(mountPivotAtLocal(`hammer_${tag}_pivot`, recoilSlidePivot, [
            sx * (L.receiverW * 0.5 + 0.005 * S), L.receiverY + 0.014 * S, L.receiverZ - 0.004 * S
        ], { role: 'hammer_cock', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 0] } }));
        hPivot.add(makeMesh(`shotgun_hammer_${tag}`, hammerGeo, matDark));
    }
    hammerGeo.dispose();

    // Hinge Pin & Under-Lug Knuckle
    const hingePinGeo = makeLatheProfile([
        [0, -0.048 * S], [L.rHinge, -0.048 * S], [L.rHinge, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const hingePin = makeMesh('receiver_hinge_pin', hingePinGeo, matDark);
    hingePin.position.set(0, L.hingeY, L.hingeZ);
    hingePin.rotation.z = Math.PI * 0.5;
    recoilSlidePivot.add(hingePin);
    hingePinGeo.dispose();

    // ---- 3. Break-Action Barrel Hinge Pivot (+X Pitch Opens Barrels Downward) ----
    const barrelHingePivot = markNamedPart(mountPivotAtLocal('barrel_hinge_pivot', recoilSlidePivot, [0, L.hingeY, L.hingeZ], {
        role: 'barrel_break_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 42] }
    }));

    const localBreechZ = L.breechZ - L.hingeZ;
    const localBarrelY = L.barrelY - L.hingeY;

    // Twin Chunky Side-by-Side Barrels with Recessed Hollow Bores (Watertight Lathe)
    const barrelPairs = [
        [0, 0],
        [L.rBarrel * 1.16, 0],
        [L.rBarrel * 1.16, 0.075 * S],
        [L.rBarrel * 1.06, 0.125 * S],
        [L.rBarrel * 0.98, L.barrelLen - 0.036 * S],
        [L.rBarrel * 1.08, L.barrelLen - 0.024 * S],
        [L.rBarrel * 1.08, L.barrelLen],
        [L.rBore, L.barrelLen],
        [L.rBore, L.barrelLen - 0.036 * S],
        [0, L.barrelLen - 0.040 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelPairs, 16), 0.14);
    const breechRimGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rBore * 1.12, -0.004 * S], [L.rBore * 1.12, 0.005 * S], [0, 0.005 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const barrelMesh = markNamedPart(makeMesh(`shotgun_barrel_${tag}`, barrelGeo, matSteel));
        barrelMesh.position.set(sx * L.barrelSepX, localBarrelY, localBreechZ);
        barrelMesh.rotation.x = Math.PI * 0.5;
        barrelHingePivot.add(barrelMesh);

        // Brass shell rim seated in breech chamber
        const rim = makeMesh(`breech_shell_rim_${tag}`, breechRimGeo, matBrass);
        rim.position.set(sx * L.barrelSepX, localBarrelY, localBreechZ - 0.002 * S);
        rim.rotation.x = Math.PI * 0.5;
        barrelHingePivot.add(rim);
    }
    barrelGeo.dispose();
    breechRimGeo.dispose();

    // Breech Monoblock Collar & Center Sighting Rib (Zero Daylight Gap)
    const monoblockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelSepX * 2 + L.rBarrel * 2.1, L.rBarrel * 2.25, 0.088 * S, 0.009 * S, 2, 2.5), 0.12);
    const monoblock = markNamedPart(makeMesh('barrel_breech_monoblock', monoblockGeo, matDark));
    monoblock.position.set(0, localBarrelY - 0.004 * S, localBreechZ + 0.042 * S);
    barrelHingePivot.add(monoblock);
    monoblockGeo.dispose();

    const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, L.barrelLen - 0.026 * S, 0.004 * S, 2, 2.4), 0.12);
    const topRib = markNamedPart(makeMesh('barrel_top_rib', topRibGeo, matDark));
    topRib.position.set(0, localBarrelY + L.rBarrel * 0.84, localBreechZ + L.barrelLen * 0.5 - 0.006 * S);
    barrelHingePivot.add(topRib);
    topRibGeo.dispose();

    const underRibGeo = makeRoundedBox(0.020 * S, 0.016 * S, L.barrelLen - 0.040 * S, 0.004 * S, 2, 2.4);
    const underRib = makeMesh('barrel_under_rib', underRibGeo, matDark);
    underRib.position.set(0, localBarrelY - L.rBarrel * 0.72, localBreechZ + L.barrelLen * 0.5 - 0.012 * S);
    barrelHingePivot.add(underRib);
    underRibGeo.dispose();

    // Front Bead Sight Ramp & Glowing Tritium Bead (Strictly Behind MuzzleZ & Above Bores)
    const sightRampGeo = makeBeveledExtrude([
        [-0.018 * S, 0], [0.012 * S, 0], [0.010 * S, 0.011 * S], [-0.006 * S, 0.008 * S]
    ], 0.014 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 });
    const sightRamp = makeMesh('barrel_front_sight_ramp', sightRampGeo, matBrass);
    sightRamp.position.set(0, localBarrelY + L.rBarrel * 1.12, localBreechZ + L.barrelLen - 0.028 * S);
    barrelHingePivot.add(sightRamp);
    sightRampGeo.dispose();

    const frontBeadGeo = new THREE.SphereGeometry(0.008 * S, 10, 8);
    const frontBead = markNamedPart(makeMesh('barrel_front_sight_bead', frontBeadGeo, matSight, false));
    frontBead.position.set(0, localBarrelY + L.rBarrel * 1.12 + 0.014 * S, localBreechZ + L.barrelLen - 0.022 * S);
    barrelHingePivot.add(frontBead);
    frontBeadGeo.dispose();

    // ---- 4. Sculpted Beaver-Tail Walnut Forend & Barrel Clamp Band ----
    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelSepX * 2 + L.rBarrel * 2.25, 0.056 * S, L.forendLen, 0.015 * S, 2, 2.45), 0.08);
    const forendMesh = markNamedPart(makeMesh('shotgun_wood_forend', forendGeo, matWood));
    forendMesh.position.set(0, localBarrelY - 0.022 * S, localBreechZ + 0.022 * S + L.forendLen * 0.5);
    barrelHingePivot.add(forendMesh);
    forendGeo.dispose();

    // Forend Brass Nose Cap & Grip Ribs
    const noseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelSepX * 2 + L.rBarrel * 2.32, 0.050 * S, 0.028 * S, 0.010 * S, 2, 2.5), 0.14);
    const noseCap = makeMesh('forend_brass_nosecap', noseCapGeo, matBrass);
    noseCap.position.set(0, localBarrelY - 0.020 * S, localBreechZ + 0.024 * S + L.forendLen);
    barrelHingePivot.add(noseCap);
    noseCapGeo.dispose();

    const ribGeo = makeRoundedBox(L.barrelSepX * 2 + L.rBarrel * 2.34, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.3);
    for (let i = 0; i < 3; i++) {
        const gRib = makeMesh(`forend_grip_rib_${i}`, ribGeo, matLeather);
        gRib.position.set(0, localBarrelY - 0.026 * S, localBreechZ + 0.058 * S + i * 0.036 * S);
        barrelHingePivot.add(gRib);
    }
    ribGeo.dispose();

    // Heavy Brass Barrel Band & Front Sling Swivel
    const clampZ = localBreechZ + Math.min(L.barrelLen - 0.075 * S, L.forendLen + 0.068 * S);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelSepX * 2 + L.rBarrel * 2.32, L.rBarrel * 2.28, 0.026 * S, 0.007 * S, 2, 2.5), 0.14);
    const clampBand = markNamedPart(makeMesh('barrel_clamp_band', clampGeo, matBrass));
    clampBand.position.set(0, localBarrelY, clampZ);
    barrelHingePivot.add(clampBand);
    clampGeo.dispose();

    const frontSwivelRing = makeMesh('barrel_swivel_ring', swivelRingGeo, matDark);
    frontSwivelRing.position.set(0, localBarrelY - L.rBarrel * 1.15 - 0.010 * S, clampZ);
    frontSwivelRing.rotation.y = Math.PI * 0.5;
    barrelHingePivot.add(frontSwivelRing);
    swivelRingGeo.dispose();

    // ---- 5. Hero Asymmetry: Side Leather Shell Bandolier (hasShellBandolier) ----
    if (hasShellBandolier) {
        const bandZ = rearZ + L.stockLen * 0.44;
        const bandY = (buttTopY + buttBotY) * 0.5 + 0.010 * S;
        const bandW = 0.128 * S;
        const bandH = 0.068 * S;

        const carrierGeo = makeRoundedBox(0.014 * S, bandH, bandW, 0.005 * S, 2, 2.4);
        const carrier = markNamedPart(makeMesh('stock_shell_bandolier', carrierGeo, matLeather));
        carrier.position.set(L.stockThickX * 0.5 + 0.003 * S, bandY, bandZ);
        animGroup.add(carrier);
        carrierGeo.dispose();

        const shellHullGeo = makeLatheProfile([
            [0, -0.028 * S], [L.rShell, -0.028 * S], [L.rShell, 0.014 * S], [L.rShell * 0.86, 0.020 * S], [0, 0.020 * S]
        ], 12);
        const shellBrassGeo = makeLatheProfile([
            [0, -0.032 * S], [L.rShell * 1.14, -0.032 * S], [L.rShell * 1.14, -0.026 * S],
            [L.rShell * 1.04, -0.026 * S], [L.rShell * 1.04, -0.010 * S], [0, -0.010 * S]
        ], 12);
        const loopGeo = makeRoundedBox(0.018 * S, 0.022 * S, L.rShell * 2.25, 0.004 * S, 2, 2.4);

        for (let i = 0; i < 4; i++) {
            const sz = bandZ - 0.044 * S + i * 0.0295 * S;
            const sx = L.stockThickX * 0.5 + 0.015 * S;
            const hull = makeMesh(`bandolier_shell_hull_${i}`, shellHullGeo, matShell);
            hull.position.set(sx, bandY + 0.004 * S, sz);
            animGroup.add(hull);

            const brassBase = makeMesh(`bandolier_shell_brass_${i}`, shellBrassGeo, matBrass);
            brassBase.position.set(sx, bandY + 0.004 * S, sz);
            animGroup.add(brassBase);

            const loop = makeMesh(`bandolier_shell_loop_${i}`, loopGeo, matLeather);
            loop.position.set(sx - 0.002 * S, bandY - 0.002 * S, sz);
            animGroup.add(loop);
        }
        shellHullGeo.dispose();
        shellBrassGeo.dispose();
        loopGeo.dispose();
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', barrelHingePivot, [0, L.forendGripY - L.hingeY, L.forendGripZ - L.hingeZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', barrelHingePivot, [0, localBarrelY, localBreechZ + L.barrelLen + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', recoilSlidePivot, [0, L.receiverTopY + 0.004 * S, L.receiverZ + 0.012 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_sg_main', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(barrelHingePivot, { name: 'col_sg_barrels', type: 'capsule', axis: 'z', parentNode: barrelHingePivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
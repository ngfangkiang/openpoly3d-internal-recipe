// Asset: tactical_lockpick_set | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Articulated tactical hard-shell lockpick kit with 5 distinct picks, tension wrenches, cutaway practice padlock & clip-on micro-LED.
// Rig: handheld_showcase (anim_root -> lid_pivot [X hinge, zeroed rest], pickup_center socket, dual pickup colliders).

export const meta = {
    id: 'tactical_lockpick_set',
    name: 'Tactical Lockpick Set',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_tool', 'openable_container'],
    sceneTags: ['lockpick', 'tactical', 'stealth', 'detective', 'toolkit', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spec_ops', options: ['spec_ops', 'brass_master', 'cobalt_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        kitWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasPracticeCylinder: { type: 'boolean', group: 'structure', default: true },
        hasMicroLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Field Spec-Ops Kit',
            values: { colorway: 'spec_ops', accentColor: '', kitWidth: 1.0, hasPracticeCylinder: true, hasMicroLight: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Slim Roll',
            values: { colorway: 'cobalt_recon', accentColor: '', kitWidth: 0.85, hasPracticeCylinder: false, hasMicroLight: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Master Locksmith Case',
            values: { colorway: 'brass_master', accentColor: '', kitWidth: 1.18, hasPracticeCylinder: true, hasMicroLight: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Night Infiltration Kit',
            values: { colorway: 'spec_ops', accentColor: '#00E5FF', kitWidth: 1.05, hasPracticeCylinder: true, hasMicroLight: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Recon Tray',
            values: { colorway: 'brass_master', accentColor: '#FF9E2C', kitWidth: 1.12, hasPracticeCylinder: false, hasMicroLight: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['detective_evidence_briefcase', 'tactical_breaching_charge', 'brass_skeleton_keyring', 'spy_mini_camera'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spec_ops', 'brass_master', 'cobalt_recon'], 'spec_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const kitWidth = clamp(options.kitWidth, 0.85, 1.20, 1.0);
    const hasPracticeCylinder = options.hasPracticeCylinder !== undefined ? Boolean(options.hasPracticeCylinder) : true;
    const hasMicroLight = options.hasMicroLight !== undefined ? Boolean(options.hasMicroLight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, kitWidth, hasPracticeCylinder, hasMicroLight, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'ranger_assassin'
    });

    const PALETTES = {
        spec_ops: {
            shell: '#353C45', trim: '#23282F', foam: '#282E36',
            handle: '#3E4B59', steel: '#BCC8D4', brass: '#D4A24C',
            accent: '#E07A38', led: '#00E5FF'
        },
        brass_master: {
            shell: '#5A3A22', trim: '#3B2516', foam: '#3D2E28',
            handle: '#6E4726', steel: '#C4CFD9', brass: '#E2B254',
            accent: '#C93B4B', led: '#FF9E2C'
        },
        cobalt_recon: {
            shell: '#2B4263', trim: '#1D2C42', foam: '#222B38',
            handle: '#365278', steel: '#C2D0DC', brass: '#C9A85C',
            accent: '#3B8C5A', led: '#4CE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spec_ops;
    const accentHex = resolveHex(accentColor, pal.accent);
    const ledHex = resolveHex(accentColor, pal.led);

    const trayW = 0.44 * kitWidth * S;
    const trayD = 0.30 * S;
    const trayH = 0.068 * S;
    const wallT = 0.022 * S;
    const recessDepth = 0.036 * S;
    const innerW = trayW - wallT * 2;
    const innerD = trayD - wallT * 2;
    const cavityFloorY = trayH - recessDepth;
    const foamH = 0.010 * S;
    const foamTopY = cavityFloorY + foamH - 0.001 * S;
    const lidH = 0.030 * S;
    const lidRecess = 0.016 * S;

    const L = strictLayout({
        S, kitWidth, trayW, trayD, trayH, wallT, recessDepth,
        innerW, innerD, cavityFloorY, foamH, foamTopY, lidH, lidRecess,
        rHinge: 0.009 * S, rShackle: 0.0065 * S, rPin: 0.0042 * S, rLight: 0.0125 * S
    });

    const matShell = makeMat('mat_case_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTrim = makeMat('mat_case_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'rubber'
    });
    const matFoam = makeMat('mat_tray_foam', 'cloth_accent', {
        color: pal.foam, roughness: 0.89, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matHandle = makeMat('mat_pick_handle', 'secondary_trim', {
        color: pal.handle, roughness: 0.44, metalness: 0.14, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_spring_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_tactical_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.50, metalness: 0.06
    });
    const matGlass = makeMat('mat_clear_lens', 'glass_clear', {
        color: '#D6F2FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matLed = makeMat('mat_led_core', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_lid_spec_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181E26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('MK-IV TACTICAL LOCKPICK KIT', 26, 48, w - 52);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = '18px monospace';
        ctx.fillText('SPRING STEEL 0.025"  //  PIN-TUMBLER SPEC', 26, 78, w - 52);
        ctx.strokeStyle = '#4B5B6E';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(24, 94);
        ctx.lineTo(w - 24, 94);
        ctx.stroke();
        const pinX = [60, 104, 148, 192, 236];
        for (let i = 0; i < pinX.length; i++) {
            const px = pinX[i];
            const splitY = 148 + (i % 3) * 14;
            ctx.strokeStyle = '#6E8199';
            ctx.lineWidth = 2;
            ctx.strokeRect(px - 10, 114, 20, 96);
            ctx.fillStyle = '#D4A24C';
            ctx.fillRect(px - 7, 118, 14, splitY - 122);
            ctx.fillStyle = '#00E5FF';
            ctx.fillRect(px - 7, splitY + 4, 14, 204 - splitY);
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(36, 166);
        ctx.lineTo(260, 166);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('SHEAR LINE', 274, 140, 210);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = '16px monospace';
        ctx.fillText('01 HOOK   02 RAKE', 274, 170, 210);
        ctx.fillText('03 DIAM   04 CITY', 274, 194, 210);
        ctx.fillText('05 BALL   TOK/BOK', 274, 218, 210);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: false });

    const matCrestDecal = makeCanvasDecal('mat_lid_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#20262E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.40, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.44, h * 0.46);
        ctx.lineTo(w * 0.56, h * 0.46);
        ctx.lineTo(w * 0.60, h * 0.72);
        ctx.lineTo(w * 0.40, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('UNIT-07', w * 0.5, h * 0.87, w * 0.65);
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spec_ops;
        const acc = rHex(applied.accentColor, p.accent);
        const led = rHex(applied.accentColor, p.led);
        if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
        if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
        if (matByName.mat_tray_foam) matByName.mat_tray_foam.color.set(p.foam);
        if (matByName.mat_pick_handle) matByName.mat_pick_handle.color.set(p.handle);
        if (matByName.mat_spring_steel) matByName.mat_spring_steel.color.set(p.steel);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_tactical_accent) matByName.mat_tactical_accent.color.set(acc);
        if (matByName.mat_led_core) {
            matByName.mat_led_core.color.set(led);
            setDayEmissive(matByName.mat_led_core, led, 0.30);
            setNightEmissive(matByName.mat_led_core, led, 1.45);
        }
    });

    // ---- 1. Base Recessed Hard-Shell Tray & Velvet Foam Liner ----
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallT, L.recessDepth, 0.008 * S, { upAxis: '+y' }));
    const trayMesh = markNamedPart(makeMesh('case_base_tray', trayGeo, matShell));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const foamGeo = makeRoundedBox(L.innerW - 0.006 * S, L.foamH, L.innerD - 0.006 * S, 0.003 * S, 1, 2.3);
    const foamMesh = markNamedPart(makeMesh('tray_foam_liner', foamGeo, matFoam));
    foamMesh.position.set(0, L.cavityFloorY + L.foamH * 0.5 - 0.001 * S, 0);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const dividerX = L.innerW * 0.09;
    const divGeo = makeRoundedBox(0.012 * S, 0.022 * S, L.innerD - 0.014 * S, 0.003 * S, 1, 2.4);
    const divMesh = makeMesh('tray_center_divider', divGeo, matFoam);
    divMesh.position.set(dividerX, L.foamTopY + 0.009 * S, 0);
    animGroup.add(divMesh);
    divGeo.dispose();

    // 4 chunky corner bumpers
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.trayH * 0.88, 0.044 * S, 0.010 * S, 2, 2.3));
    for (const [idx, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const b = makeMesh(`case_corner_bumper_${idx}`, bumperGeo, matTrim);
        b.position.set(sx * (L.trayW * 0.5 - 0.014 * S), L.trayH * 0.46, sz * (L.trayD * 0.5 - 0.014 * S));
        animGroup.add(b);
    }
    bumperGeo.dispose();

    // Front twin latches + carry handle (+Z)
    const latchBaseGeo = makeRoundedBox(0.036 * S, 0.038 * S, 0.016 * S, 0.004 * S, 1, 2.3);
    const latchClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    const pipGeo = makeRoundedBox(0.012 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.2);
    for (const [tag, sx] of [['l', -1], ['r', 1]]) {
        const lx = sx * (L.trayW * 0.30);
        const lb = makeMesh(`front_latch_base_${tag}`, latchBaseGeo, matTrim);
        lb.position.set(lx, L.trayH * 0.56, L.trayD * 0.5 + 0.004 * S);
        animGroup.add(lb);
        const lc = makeMesh(`front_latch_clasp_${tag}`, latchClaspGeo, matBrass);
        lc.position.set(lx, L.trayH * 0.62, L.trayD * 0.5 + 0.012 * S);
        animGroup.add(lc);
        const pip = makeMesh(`front_latch_tritium_${tag}`, pipGeo, matLed, false);
        pip.position.set(lx, L.trayH * 0.40, L.trayD * 0.5 + 0.013 * S);
        animGroup.add(pip);
    }
    latchBaseGeo.dispose();
    latchClaspGeo.dispose();
    pipGeo.dispose();

    const handlePts = [
        [-0.062 * S, L.trayH * 0.48, L.trayD * 0.5 - 0.004 * S],
        [-0.058 * S, L.trayH * 0.48, L.trayD * 0.5 + 0.028 * S],
        [0, L.trayH * 0.48, L.trayD * 0.5 + 0.034 * S],
        [0.058 * S, L.trayH * 0.48, L.trayD * 0.5 + 0.028 * S],
        [0.062 * S, L.trayH * 0.48, L.trayD * 0.5 - 0.004 * S]
    ];
    const carryGeo = makeTaperedTube(handlePts, 0.009 * S, 14, 8, { profile: 'strap', aspect: 1.35, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('case_front_handle', carryGeo, matTrim)));
    carryGeo.dispose();

    // Side D-ring mounts (±X)
    const dMountGeo = makeRoundedBox(0.012 * S, 0.024 * S, 0.032 * S, 0.003 * S, 1, 2.3);
    for (const [tag, sx] of [['l', -1], ['r', 1]]) {
        const dm = makeMesh(`side_dring_mount_${tag}`, dMountGeo, matTrim);
        dm.position.set(sx * (L.trayW * 0.5 + 0.002 * S), L.trayH * 0.52, 0);
        animGroup.add(dm);
        const loopPts = [
            [sx * (L.trayW * 0.5 + 0.004 * S), L.trayH * 0.52, -0.012 * S],
            [sx * (L.trayW * 0.5 + 0.018 * S), L.trayH * 0.50, -0.010 * S],
            [sx * (L.trayW * 0.5 + 0.020 * S), L.trayH * 0.50, 0.010 * S],
            [sx * (L.trayW * 0.5 + 0.004 * S), L.trayH * 0.52, 0.012 * S]
        ];
        const lGeo = makeTaperedTube(loopPts, 0.0035 * S, 10, 6);
        animGroup.add(makeMesh(`side_dring_loop_${tag}`, lGeo, matSteel));
        lGeo.dispose();
    }
    dMountGeo.dispose();

    // Rear heavy-duty hinge knuckles (-Z)
    const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rHinge, -0.022 * S], [L.rHinge, 0.022 * S], [0, 0.022 * S]
    ], 12));
    const hPinGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rHinge * 0.52, -0.026 * S], [L.rHinge * 0.52, 0.026 * S], [0, 0.026 * S]
    ], 10);
    for (const [tag, sx] of [['l', -1], ['r', 1]]) {
        const hx = sx * (L.trayW * 0.28);
        const hk = makeMesh(`rear_hinge_knuckle_${tag}`, hingeGeo, matTrim);
        hk.rotation.z = Math.PI * 0.5;
        hk.position.set(hx, L.trayH, -L.trayD * 0.5 - 0.002 * S);
        animGroup.add(hk);
        const hp = makeMesh(`rear_hinge_pin_${tag}`, hPinGeo, matBrass);
        hp.rotation.z = Math.PI * 0.5;
        hp.position.set(hx, L.trayH, -L.trayD * 0.5 - 0.002 * S);
        animGroup.add(hp);
    }
    hingeGeo.dispose();
    hPinGeo.dispose();

    // ---- 2. Left Bay: 5 Precision Lockpicks (Hook, Bogota, Diamond, City, Ball) ----
    const pickZoneLeft = -L.innerW * 0.45;
    const pickZoneRight = dividerX - 0.024 * S;
    const pickCount = 5;
    const pickHandleLen = L.innerD * 0.40;
    const pickBladeLen = L.innerD * 0.36;
    const handleZ = L.innerD * 0.21;
    const bladeStartZ = handleZ - pickHandleLen * 0.5 + 0.012 * S;
    const pickHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.017 * S, 0.011 * S, pickHandleLen, 0.0035 * S, 1, 2.35));
    const pickBandGeo = makeRoundedBox(0.0185 * S, 0.0122 * S, 0.012 * S, 0.002 * S, 1, 2.3);
    const pickRivGeo = new THREE.CylinderGeometry(0.0026 * S, 0.0026 * S, 0.0128 * S, 8);

    const makePickBladePts = (kind, len) => {
        const w = 0.0052 * S;
        const n = 0.0030 * S;
        if (kind === 'hook') {
            return [[0, -w * 0.5], [len * 0.82, -n * 0.5], [len, -n * 1.6], [len * 0.94, -n * 2.5], [len * 0.84, -n * 1.1], [len * 0.78, n * 0.5], [0, w * 0.5]];
        }
        if (kind === 'bogota') {
            return [[0, -w * 0.5], [len * 0.58, -n * 0.5], [len * 0.68, -n * 2.1], [len * 0.76, -n * 0.5], [len * 0.84, -n * 2.2], [len * 0.92, -n * 0.5], [len, -n * 1.8], [len * 0.96, n * 0.5], [0, w * 0.5]];
        }
        if (kind === 'diamond') {
            return [[0, -w * 0.5], [len * 0.74, -n * 0.5], [len * 0.88, -n * 2.3], [len, 0], [len * 0.82, n * 0.6], [0, w * 0.5]];
        }
        if (kind === 'city') {
            return [[0, -w * 0.5], [len * 0.55, -n * 0.6], [len * 0.62, -n * 1.9], [len * 0.74, -n * 1.1], [len * 0.84, -n * 2.2], [len * 0.96, -n * 1.4], [len, n * 0.4], [0, w * 0.5]];
        }
        return [[0, -w * 0.5], [len * 0.78, -n * 0.5], [len * 0.86, -n * 1.8], [len * 0.96, -n * 1.8], [len, 0], [len * 0.94, n * 1.6], [len * 0.84, n * 1.6], [len * 0.76, n * 0.5], [0, w * 0.5]];
    };

    const pickKinds = ['hook', 'bogota', 'diamond', 'city', 'ball'];
    for (let i = 0; i < pickCount; i++) {
        const px = pickZoneLeft + (i / (pickCount - 1)) * (pickZoneRight - pickZoneLeft);
        const hMesh = makeMesh(`lockpick_handle_${i + 1}`, pickHandleGeo, matHandle);
        hMesh.position.set(px, L.foamTopY + 0.0045 * S, handleZ);
        animGroup.add(i === 0 ? markNamedPart(hMesh) : hMesh);

        const bMesh = makeMesh(`lockpick_band_${i + 1}`, pickBandGeo, i % 2 === 0 ? matAccent : matBrass);
        bMesh.position.set(px, L.foamTopY + 0.0048 * S, handleZ - pickHandleLen * 0.30);
        animGroup.add(bMesh);

        const rMesh = makeMesh(`lockpick_rivet_${i + 1}`, pickRivGeo, matSteel);
        rMesh.position.set(px, L.foamTopY + 0.0048 * S, handleZ + pickHandleLen * 0.32);
        animGroup.add(rMesh);

        const bGeo = makeBeveledExtrude(makePickBladePts(pickKinds[i], pickBladeLen), 0.0032 * S, 0.0006 * S, { axis: 'y' });
        const blade = makeMesh(`lockpick_blade_${pickKinds[i]}`, bGeo, matSteel);
        blade.rotation.y = Math.PI * 0.5;
        blade.position.set(px, L.foamTopY + 0.0045 * S, bladeStartZ);
        animGroup.add(blade);
        bGeo.dispose();
    }
    pickHandleGeo.dispose();
    pickBandGeo.dispose();
    pickRivGeo.dispose();

    // Elastic retention strap across all 5 pick handles
    const strapPts = [
        [pickZoneLeft - 0.016 * S, L.foamTopY - 0.001 * S, handleZ + 0.006 * S],
        [pickZoneLeft - 0.008 * S, L.foamTopY + 0.0125 * S, handleZ + 0.006 * S],
        [(pickZoneLeft + pickZoneRight) * 0.5, L.foamTopY + 0.0135 * S, handleZ + 0.006 * S],
        [pickZoneRight + 0.008 * S, L.foamTopY + 0.0125 * S, handleZ + 0.006 * S],
        [pickZoneRight + 0.016 * S, L.foamTopY - 0.001 * S, handleZ + 0.006 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.0055 * S, 16, 6, { profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('pick_retention_strap', strapGeo, matAccent)));
    strapGeo.dispose();

    // ---- 3. Right-Front Bay: Twin Tension Wrenches (TOK & Z-Bar) ----
    const rightCenterX = (dividerX + L.innerW * 0.5) * 0.5;
    const rightSpanW = L.innerW * 0.5 - dividerX - 0.022 * S;
    const wCradleGeo = makeRoundedBox(rightSpanW * 0.90, 0.010 * S, L.innerD * 0.34, 0.003 * S, 1, 2.3);
    const wCradle = makeMesh('tension_wrench_cradle', wCradleGeo, matTrim);
    wCradle.position.set(rightCenterX, L.foamTopY + 0.004 * S, L.innerD * 0.22);
    animGroup.add(wCradle);
    wCradleGeo.dispose();

    const tw1Pts = [
        [rightCenterX - rightSpanW * 0.34, L.foamTopY + 0.0115 * S, L.innerD * 0.14],
        [rightCenterX + rightSpanW * 0.28, L.foamTopY + 0.0115 * S, L.innerD * 0.14],
        [rightCenterX + rightSpanW * 0.30, L.foamTopY + 0.0115 * S, L.innerD * 0.21]
    ];
    const tw1Geo = makeTaperedTube(tw1Pts, 0.0040 * S, 12, 6, { profile: 'strap', aspect: 0.38, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('tension_wrench_tok', tw1Geo, matSteel)));
    tw1Geo.dispose();

    const tw2Pts = [
        [rightCenterX - rightSpanW * 0.32, L.foamTopY + 0.0115 * S, L.innerD * 0.24],
        [rightCenterX - rightSpanW * 0.30, L.foamTopY + 0.0115 * S, L.innerD * 0.30],
        [rightCenterX + rightSpanW * 0.30, L.foamTopY + 0.0115 * S, L.innerD * 0.30],
        [rightCenterX + rightSpanW * 0.32, L.foamTopY + 0.0115 * S, L.innerD * 0.35]
    ];
    const tw2Geo = makeTaperedTube(tw2Pts, 0.0040 * S, 14, 6, { profile: 'strap', aspect: 0.38, normalHint: [0, 1, 0] });
    animGroup.add(makeMesh('tension_wrench_zbar', tw2Geo, matBrass));
    tw2Geo.dispose();

    // ---- 4. Right-Rear Bay: Conditional Cutaway Brass Practice Padlock ----
    const padCenterZ = -L.innerD * 0.20;
    if (hasPracticeCylinder) {
        const padW = Math.min(rightSpanW * 0.62, 0.072 * S);
        const padD = L.innerD * 0.34;
        const padH = 0.026 * S;
        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW, padH, padD, 0.006 * S, 2, 2.3));
        const padBody = markNamedPart(makeMesh('practice_padlock_body', padGeo, matBrass));
        padBody.position.set(rightCenterX - rightSpanW * 0.06, L.foamTopY + padH * 0.46, padCenterZ + 0.012 * S);
        animGroup.add(padBody);
        padGeo.dispose();

        const winGeo = makeRoundedBox(padW * 0.68, 0.004 * S, padD * 0.56, 0.0015 * S, 1, 2.2);
        const winMesh = makeMesh('practice_padlock_window', winGeo, matGlass, false);
        winMesh.position.set(padBody.position.x, L.foamTopY + padH * 0.94, padBody.position.z);
        animGroup.add(winMesh);
        winGeo.dispose();

        const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.012 * S, 8);
        for (let p = 0; p < 4; p++) {
            const pm = makeMesh(`practice_tumbler_pin_${p + 1}`, pinGeo, p % 2 === 0 ? matSteel : matAccent);
            pm.rotation.z = Math.PI * 0.5;
            pm.position.set(padBody.position.x, L.foamTopY + padH * 0.80, padBody.position.z - padD * 0.20 + p * (padD * 0.135));
            animGroup.add(pm);
        }
        pinGeo.dispose();

        const shPts = [
            [padBody.position.x - padW * 0.26, L.foamTopY + padH * 0.48, padBody.position.z - padD * 0.36],
            [padBody.position.x - padW * 0.26, L.foamTopY + padH * 0.48, padBody.position.z - padD * 0.74],
            [padBody.position.x, L.foamTopY + padH * 0.48, padBody.position.z - padD * 0.84],
            [padBody.position.x + padW * 0.26, L.foamTopY + padH * 0.48, padBody.position.z - padD * 0.74],
            [padBody.position.x + padW * 0.26, L.foamTopY + padH * 0.48, padBody.position.z - padD * 0.36]
        ];
        const shGeo = makeTaperedTube(shPts, L.rShackle, 14, 8);
        animGroup.add(makeMesh('practice_padlock_shackle', shGeo, matSteel));
        shGeo.dispose();
    } else {
        const caddyGeo = makeRoundedBox(rightSpanW * 0.78, 0.014 * S, L.innerD * 0.30, 0.004 * S, 1, 2.3);
        const caddy = makeMesh('spare_torsion_caddy', caddyGeo, matTrim);
        caddy.position.set(rightCenterX, L.foamTopY + 0.006 * S, padCenterZ);
        animGroup.add(caddy);
        caddyGeo.dispose();
    }

    // ---- 5. Articulated Tactical Lid (lid_pivot at rear -Z hinge, zeroed rest pose) ----
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.trayH, -L.trayD * 0.5], {
        role: 'container_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-112, 0] }, defaultOpenRatio: 0.86
    });
    const lidHost = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-1.675, 0, 0] });

    const lidGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.trayW, L.lidH, L.trayD, L.wallT, L.lidRecess, 0.008 * S, { upAxis: '-y' }));
    const lidShell = markNamedPart(makeMesh('case_top_lid', lidGeo, matShell));
    lidShell.position.set(0, L.lidH * 0.5, L.trayD * 0.5);
    lidHost.add(lidShell);
    lidGeo.dispose();

    // Back-3/4 outer lid stiffening ribs + unit crest decal
    const ribGeo = makeRoundedBox(0.022 * S, 0.008 * S, L.trayD * 0.76, 0.003 * S, 1, 2.3);
    for (const [tag, rx] of [['l1', -L.trayW * 0.34], ['l2', -L.trayW * 0.24], ['r1', L.trayW * 0.24], ['r2', L.trayW * 0.34]]) {
        const rb = makeMesh(`lid_outer_rib_${tag}`, ribGeo, matTrim);
        rb.position.set(rx, L.lidH + 0.002 * S, L.trayD * 0.5);
        lidHost.add(rb);
    }
    ribGeo.dispose();

    mountSurfaceDecal('lid_outer_crest_decal', lidShell, matCrestDecal, [0.11 * S, 0.11 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lidHost
    });

    // Inner lid recessed spec plate + diagram decal (faces +Z toward viewer when lid is open)
    const specPlateGeo = makeRoundedBox(L.innerW * 0.68, 0.006 * S, L.innerD * 0.44, 0.002 * S, 1, 2.2);
    const specPlate = makeMesh('lid_inner_spec_plate', specPlateGeo, matTrim);
    specPlate.position.set(-L.innerW * 0.08, L.lidH - L.lidRecess + 0.003 * S, L.trayD * 0.40);
    lidHost.add(specPlate);
    specPlateGeo.dispose();

    mountSurfaceDecal('lid_inner_spec_decal', specPlate, matSpecDecal, [L.innerW * 0.64, L.innerD * 0.40], {
        face: '-y', shape: 'rect', surfaceOffset: 0.004, conformToSurface: 'auto', parent: lidHost
    });

    // Spare quick-draw rakes clipped along inner lid right edge
    const pocketBarGeo = makeRoundedBox(L.innerW * 0.22, 0.009 * S, 0.016 * S, 0.002 * S, 1, 2.3);
    const pBar = makeMesh('lid_spare_clip_bar', pocketBarGeo, matAccent);
    pBar.position.set(L.innerW * 0.34, L.lidH - L.lidRecess + 0.006 * S, L.trayD * 0.46);
    lidHost.add(pBar);
    pocketBarGeo.dispose();

    const spareGeo = makeRoundedBox(0.010 * S, 0.004 * S, L.innerD * 0.56, 0.0015 * S, 1, 2.2);
    for (let k = 0; k < 2; k++) {
        const sp = makeMesh(`lid_spare_rake_${k + 1}`, spareGeo, matSteel);
        sp.position.set(L.innerW * 0.30 + k * 0.022 * S, L.lidH - L.lidRecess + 0.004 * S, L.trayD * 0.46);
        lidHost.add(sp);
    }
    spareGeo.dispose();

    // Conditional clip-on tactical micro-LED inspection penlight inside upper lid
    if (hasMicroLight) {
        const lightZ = L.trayD * 0.78;
        const lightY = L.lidH - L.lidRecess + 0.009 * S;
        const lightLen = L.innerW * 0.44;
        const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -lightLen * 0.5], [L.rLight * 0.72, -lightLen * 0.5],
            [L.rLight * 0.86, -lightLen * 0.42], [L.rLight * 0.86, lightLen * 0.28],
            [L.rLight * 1.12, lightLen * 0.34], [L.rLight * 1.12, lightLen * 0.50], [0, lightLen * 0.50]
        ], 14));
        const lightBody = markNamedPart(makeMesh('tactical_micro_light', bodyGeo, matHandle));
        lightBody.rotation.z = -Math.PI * 0.5;
        lightBody.position.set(-L.innerW * 0.06, lightY, lightZ);
        lidHost.add(lightBody);
        bodyGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, lightLen * 0.46], [L.rLight * 1.16, lightLen * 0.46],
            [L.rLight * 1.16, lightLen * 0.53], [L.rLight * 0.86, lightLen * 0.53], [0, lightLen * 0.49]
        ], 14);
        const bezel = makeMesh('micro_light_bezel', bezelGeo, matBrass);
        bezel.rotation.z = -Math.PI * 0.5;
        bezel.position.copy(lightBody.position);
        lidHost.add(bezel);
        bezelGeo.dispose();

        const ledGeo = new THREE.SphereGeometry(L.rLight * 0.62, 10, 8);
        const ledCore = makeMesh('micro_light_led_core', ledGeo, matLed, false);
        ledCore.position.set(lightBody.position.x + lightLen * 0.48, lightY, lightZ);
        lidHost.add(ledCore);
        ledGeo.dispose();

        const lensGeo = new THREE.CylinderGeometry(L.rLight * 0.90, L.rLight * 0.90, 0.004 * S, 12);
        const lens = makeMesh('micro_light_lens', lensGeo, matGlass, false);
        lens.rotation.z = Math.PI * 0.5;
        lens.position.set(lightBody.position.x + lightLen * 0.525, lightY, lightZ);
        lidHost.add(lens);
        lensGeo.dispose();

        const clampGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.026 * S, 0.003 * S, 1, 2.3);
        for (const [tag, cx] of [['l', -lightLen * 0.24], ['r', lightLen * 0.16]]) {
            const cl = makeMesh(`micro_light_clip_${tag}`, clampGeo, matTrim);
            cl.position.set(lightBody.position.x + cx, lightY - 0.004 * S, lightZ);
            lidHost.add(cl);
        }
        clampGeo.dispose();
    }

    // ---- 6. Standard Socket & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, L.trayH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(trayMesh, { name: 'col_lockpick_base', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(lidShell, { name: 'col_lockpick_lid', type: 'box', parentNode: lidPivot, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
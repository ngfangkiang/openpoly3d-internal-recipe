// Asset: bubble_stasis_freeze_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center
// Chunky vinyl-chibi cryo stasis rifle with spinning bubble core, prismatic recoil slide, and flared diffuser muzzle

export const meta = {
    id: 'bubble_stasis_freeze_rifle',
    name: 'Bubble Stasis Freeze Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'rifle', 'scifi', 'cryo', 'freeze', 'bubble', 'stasis', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.04 },
        chamberScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.06 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_cryo', options: ['full_cryo', 'optic_only', 'compact_carbine'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Stasis Hero', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.36, chamberScale: 1.0, attachmentStyle: 'full_cryo', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sub-Zero Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.26, chamberScale: 0.84, attachmentStyle: 'compact_carbine', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Permafrost Heavy Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, chamberScale: 1.20, attachmentStyle: 'full_cryo', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Deep-Freeze Night Core', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.38, chamberScale: 1.06, attachmentStyle: 'full_cryo', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Chrono-Bubble Scout', values: { rarity: 'epic', accentColor: '#7B61FF', barrelLength: 0.32, chamberScale: 1.12, attachmentStyle: 'optic_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cryo_stasis_grenade', 'frost_bubble_projectile', 'arctic_scifi_trooper', 'cryo_ammo_canister'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeFaceted, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.26, 0.48, 0.36);
    const chamberScale = clamp(options.chamberScale, 0.82, 1.22, 1.0);
    const attachmentStyle = pick(options.attachmentStyle, ['full_cryo', 'optic_only', 'compact_carbine'], 'full_cryo');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, chamberScale, attachmentStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { shell: '#DCE6F0', trim: '#3A7BD5', frame: '#2E3642', brass: '#B8C4D0', grip: '#252B33', glass: '#9CE8FF', glow: '#38D6FF' },
        epic: { shell: '#D6DDF0', trim: '#5B4CC4', frame: '#27293A', brass: '#C4CCE0', grip: '#222230', glass: '#B5B8FF', glow: '#7B61FF' },
        legendary: { shell: '#EEF5FB', trim: '#1E88C8', frame: '#2C3440', brass: '#D4A24C', grip: '#262C34', glass: '#A2F0FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasOptic = attachmentStyle === 'full_cryo' || attachmentStyle === 'optic_only';
    const hasSideCanisters = attachmentStyle === 'full_cryo';

    const L = strictLayout({
        S,
        hasOptic,
        hasSideCanisters,
        recW: 0.098 * S,
        recH: 0.104 * S,
        recLen: 0.31 * S,
        recY: 0.092 * S,
        recZ: 0.095 * S,
        barrelY: 0.098 * S,
        barrelStartZ: 0.23 * S,
        barrelLen: barrelLength * S,
        barrelEndZ: (0.23 + barrelLength) * S,
        rBarrel: 0.024 * S,
        nozzleLen: 0.082 * S,
        rNozzleRear: 0.032 * S,
        rNozzleFront: 0.056 * S,
        muzzleZ: (0.23 + barrelLength + 0.086) * S,
        rChamber: 0.064 * chamberScale * S,
        chamberY: (0.148 + (chamberScale - 1.0) * 0.022) * S,
        chamberZ: 0.105 * S,
        recoilStroke: 0.044 * S,
        foregripZ: (0.23 + barrelLength * 0.34) * S,
        foregripY: 0.012 * S,
        stockRearZ: -0.315 * S
    });

    const matShell = makeMat('mat_cryo_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.06, aoMode: 'cool', microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_cryo_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.32, metalness: 0.44, hdrMetalness: 0.78, aoMode: 'cool'
    });
    const matFrame = makeMat('mat_cryo_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_cryo_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_cryo_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cryo_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer', renderOrder: 6
    });
    const matCore = makeMat('mat_cryo_core', 'emissive_core', {
        color: glowHex, roughness: 0.09, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cryo_shell) matByName.mat_cryo_shell.color.set(p.shell);
        if (matByName.mat_cryo_trim) matByName.mat_cryo_trim.color.set(p.trim);
        if (matByName.mat_cryo_frame) matByName.mat_cryo_frame.color.set(p.frame);
        if (matByName.mat_cryo_brass) matByName.mat_cryo_brass.color.set(p.brass);
        if (matByName.mat_cryo_glass) matByName.mat_cryo_glass.color.set(p.glass);
        if (matByName.mat_cryo_core) {
            matByName.mat_cryo_core.color.set(g);
            setDayEmissive(matByName.mat_cryo_core, g, 0.42);
            setNightEmissive(matByName.mat_cryo_core, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered around [0, 0, 0]) & Trigger Guard
    const gripGroup = markNamedPart(makeGroup('weapon_pistol_grip'));
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.132 * S, 0.056 * S, 0.015 * S, 2, 2.5, 0.92));
    const gripMesh = makeMesh('grip_body', gripGeo, matGrip);
    gripMesh.position.set(0, -0.008 * S, -0.006 * S);
    gripMesh.rotation.x = -0.24;
    gripGroup.add(gripMesh);
    gripGeo.dispose();

    const gripPommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.026 * S, 0.068 * S, 0.009 * S, 2, 2.4));
    const gripPommel = makeMesh('grip_base_cap', gripPommelGeo, matBrass);
    gripPommel.position.set(0, -0.072 * S, -0.022 * S);
    gripPommel.rotation.x = -0.24;
    gripGroup.add(gripPommel);
    gripPommelGeo.dispose();

    const triggerGuardGeo = makeTaperedTube([
        [0, 0.052 * S, 0.016 * S],
        [0, -0.012 * S, 0.036 * S],
        [0, -0.014 * S, 0.088 * S],
        [0, 0.052 * S, 0.102 * S]
    ], 0.0075 * S, lodSeg(14, 10), lodSeg(8, 6), { profile: 'strap', aspect: 1.8 });
    gripGroup.add(makeMesh('trigger_guard', triggerGuardGeo, matFrame));
    triggerGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    const triggerMesh = makeMesh('weapon_trigger', triggerGeo, matBrass);
    triggerMesh.position.set(0, 0.026 * S, 0.054 * S);
    triggerMesh.rotation.x = 0.28;
    gripGroup.add(triggerMesh);
    triggerGeo.dispose();
    animGroup.add(gripGroup);

    // 2. Chunky Buttstock Assembly (strictly z < 0)
    const stockGroup = markNamedPart(makeGroup('weapon_buttstock'));
    const stockProfileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.035 * S, 0.044 * S],
        [-0.035 * S, 0.128 * S],
        [-0.295 * S, 0.122 * S],
        [-0.295 * S, -0.012 * S],
        [-0.215 * S, -0.008 * S],
        [-0.145 * S, 0.032 * S]
    ], 0.062 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.12);
    stockGroup.add(makeMesh('stock_chassis', stockProfileGeo, matShell));
    stockProfileGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, 0.145 * S, 0.012 * S, 2, 2.5));
    const cheekMesh = makeMesh('stock_cheek_rest', cheekGeo, matTrim);
    cheekMesh.position.set(0, 0.128 * S, -0.175 * S);
    stockGroup.add(cheekMesh);
    cheekGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.148 * S, 0.034 * S, 0.013 * S, 2, 2.5));
    const buttpad = makeMesh('stock_buttpad', buttpadGeo, matGrip);
    buttpad.position.set(0, 0.056 * S, L.stockRearZ + 0.016 * S);
    stockGroup.add(buttpad);
    buttpadGeo.dispose();

    const stockStrut = makeStrutBetween('stock_lower_brace', [0, -0.048 * S, -0.018 * S], [0, 0.006 * S, -0.255 * S], 0.011 * S, matFrame, { embed: 0.015 * S, parent: stockGroup });
    stockStrut.castShadow = true;
    animGroup.add(stockGroup);

    // 3. Multi-Layer Main Receiver Core & Recessed Cooling Bays
    const receiverCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, L.recH * 0.88, L.recLen * 1.04, 0.016 * S, 2, 2.5));
    const receiverCore = markNamedPart(makeMesh('weapon_receiver_core', receiverCoreGeo, matFrame));
    receiverCore.position.set(0, L.recY, L.recZ);
    animGroup.add(receiverCore);
    receiverCoreGeo.dispose();

    const receiverShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLen * 0.94, 0.022 * S, 2, 2.55));
    const receiverShell = markNamedPart(makeMesh('weapon_receiver_shell', receiverShellGeo, matShell));
    receiverShell.position.set(0, L.recY, L.recZ);
    animGroup.add(receiverShell);
    receiverShellGeo.dispose();

    const lowerBellyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.72, 0.036 * S, L.recLen * 0.72, 0.010 * S, 2, 2.4));
    const lowerBelly = makeMesh('receiver_lower_belly', lowerBellyGeo, matTrim);
    lowerBelly.position.set(0, L.recY - L.recH * 0.46, L.recZ + 0.025 * S);
    animGroup.add(lowerBelly);
    lowerBellyGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.020 * S, 0.042 * S, 0.115 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`receiver_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
        vent.position.set(sx * (L.recW * 0.5 + 0.008 * S), L.recY - 0.004 * S, L.recZ + 0.035 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Telemetry Display Decal (+X side) & Circular Rear Cryo Pressure Gauge (-Z bulkhead)
    const hudDecalMat = makeCanvasDecal('mat_cryo_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#152232';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px monospace';
        ctx2d.fillText('-196°C', 32, 92, w - 64);
        ctx2d.fillStyle = '#E8F7FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('STASIS MAX', 32, 148, w - 64);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#2D4A60';
            ctx2d.fillRect(32 + i * 74, 178, 56, 48);
        }
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_telemetry_hud', receiverShell, hudDecalMat, [0.095 * S, 0.048 * S], {
        face: '+x', offsetUV: [-0.065 * S, 0.012 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const rearGaugeBezelGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(16, 12));
    const rearGaugeBezel = markNamedPart(makeMesh('rear_pressure_gauge', rearGaugeBezelGeo, matBrass));
    rearGaugeBezel.rotation.x = -Math.PI * 0.5;
    rearGaugeBezel.position.set(0, L.recY + 0.012 * S, L.recZ - L.recLen * 0.47 - 0.004 * S);
    animGroup.add(rearGaugeBezel);
    rearGaugeBezelGeo.dispose();

    const gaugeDecalMat = makeCanvasDecal('mat_cryo_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#111C28';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.75, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5E5E';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.56, cy - r * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.15 });
    mountSurfaceDecal('rear_gauge_dial', rearGaugeBezel, gaugeDecalMat, [0.036 * S, 0.036 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 4. Hero Bubble Stasis Containment Chamber & Spinning Energy Core
    const chamberGroup = markNamedPart(makeGroup('stasis_bubble_chamber'));
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rChamber * 2.15, 0.044 * S, L.rChamber * 2.05, 0.014 * S, 2, 2.5));
    const cradle = makeMesh('chamber_cradle', cradleGeo, matFrame);
    cradle.position.set(0, L.chamberY - L.rChamber * 0.72, L.chamberZ);
    chamberGroup.add(cradle);
    cradleGeo.dispose();

    for (const sz of [-1, 1]) {
        const capGeo = makeLatheProfile([
            [0, 0], [L.rChamber * 0.72, 0], [L.rChamber * 0.78, 0.016 * S], [L.rChamber * 0.58, 0.028 * S], [0, 0.028 * S]
        ], lodSeg(18, 12));
        const cap = makeMesh(`chamber_collar_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
        cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        cap.position.set(0, L.chamberY, L.chamberZ + sz * (L.rChamber * 0.82));
        chamberGroup.add(cap);
        capGeo.dispose();
    }

    for (const sx of [-1, 1]) {
        const ribGeo = makeTaperedTube([
            [sx * L.rChamber * 0.55, L.chamberY - 0.015 * S, L.chamberZ - L.rChamber * 0.85],
            [sx * L.rChamber * 1.12, L.chamberY + 0.012 * S, L.chamberZ],
            [sx * L.rChamber * 0.55, L.chamberY - 0.015 * S, L.chamberZ + L.rChamber * 0.85]
        ], 0.0085 * S, lodSeg(14, 10), lodSeg(8, 6), { profile: 'd_trim', aspect: 1.25 });
        chamberGroup.add(makeMesh(`chamber_guard_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim));
        ribGeo.dispose();
    }

    const domeGeo = new THREE.SphereGeometry(L.rChamber, lodSeg(22, 14), lodSeg(16, 10));
    const domeMesh = markNamedPart(makeMesh('stasis_dome_glass', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.chamberY, L.chamberZ);
    chamberGroup.add(domeMesh);
    domeGeo.dispose();
    animGroup.add(chamberGroup);

    // Core Pivot (Energy Core: Faceted Frost Crystal + Suspended Stasis Bubbles)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberY, L.chamberZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rChamber * 0.44, 0)));
    const crystalMesh = makeMesh('stasis_core_crystal', crystalGeo, matCore, false);
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const bubbleOffsets = [
        [0.46, 0.30, 0.24, 0.20],
        [-0.44, -0.26, 0.30, 0.17],
        [0.24, -0.40, -0.34, 0.15],
        [-0.30, 0.36, -0.30, 0.18]
    ];
    for (let i = 0; i < bubbleOffsets.length; i++) {
        const [bx, by, bz, br] = bubbleOffsets[i];
        const bGeo = makeSmoothBlob(L.rChamber * br, { wSeg: 10, hSeg: 8, amp: 0.08, seed: 41 + i * 17 });
        const bMesh = makeMesh(`stasis_bubble_${i + 1}`, bGeo, matCore, false);
        bMesh.position.set(bx * L.rChamber, by * L.rChamber, bz * L.rChamber);
        bMesh.userData.allowFloat = true;
        corePivot.add(bMesh);
        bGeo.dispose();
    }

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.chamberY, L.chamberZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rChamber * 0.74, 0.0055 * S, 8, lodSeg(24, 16));
    const ringMesh = makeMesh('stasis_stabilizer_ring', ringGeo, matBrass, false);
    ringMesh.userData.allowFloat = true;
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    // 5. Prismatic Recoil Slide Assembly (strictly slides backward -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ + 0.04 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const slideBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.90, 0.068 * S, 0.125 * S, 0.014 * S, 2, 2.5));
    const slideBody = makeMesh('recoil_cryo_shroud', slideBodyGeo, matTrim);
    recoilPivot.add(slideBody);
    slideBodyGeo.dispose();

    for (const sx of [-1, 1]) {
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.092 * S, 0.005 * S, 2, 2.4));
        const fin = makeMesh(`recoil_cooling_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matBrass);
        fin.position.set(sx * (L.recW * 0.48), 0.008 * S, -0.005 * S);
        recoilPivot.add(fin);
        finGeo.dispose();
    }

    // 6. Cryo Barrel, Cooling Ribs, Foregrip & Flared Bubble-Diffuser Muzzle
    const barrelGroup = markNamedPart(makeGroup('weapon_cryo_barrel'));
    const barrelProfileGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.18, 0], [L.rBarrel * 1.18, L.barrelLen * 0.22],
        [L.rBarrel, L.barrelLen * 0.28], [L.rBarrel, L.barrelLen], [0, L.barrelLen]
    ], lodSeg(18, 12));
    const barrelMesh = makeMesh('cryo_inner_barrel', barrelProfileGeo, matFrame);
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    barrelGroup.add(barrelMesh);
    barrelProfileGeo.dispose();

    const underRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, L.barrelLen * 0.74, 0.012 * S, 2, 2.45));
    const underRail = makeMesh('barrel_under_shroud', underRailGeo, matShell);
    underRail.position.set(0, L.barrelY - 0.036 * S, L.barrelStartZ + L.barrelLen * 0.40);
    barrelGroup.add(underRail);
    underRailGeo.dispose();

    const ribCount = Math.max(3, Math.round(L.barrelLen / (0.095 * S)));
    for (let i = 0; i < ribCount; i++) {
        const frac = (i + 1) / (ribCount + 1);
        const rz = L.barrelStartZ + L.barrelLen * (0.28 + frac * 0.62);
        const ribGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 1.56, 0], [L.rBarrel * 1.62, 0.008 * S],
            [L.rBarrel * 1.56, 0.016 * S], [0, 0.016 * S]
        ], lodSeg(16, 10));
        const rib = makeMesh(`cryo_cooling_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matBrass : matTrim);
        rib.rotation.x = Math.PI * 0.5;
        rib.position.set(0, L.barrelY, rz);
        barrelGroup.add(rib);
        ribGeo.dispose();
    }

    // Ergonomic Offhand Foregrip
    const foregripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.088 * S, 0.052 * S, 0.014 * S, 2, 2.5, 0.88));
    const foregrip = markNamedPart(makeMesh('weapon_foregrip', foregripGeo, matGrip));
    foregrip.position.set(0, L.foregripY + 0.014 * S, L.foregripZ);
    foregrip.rotation.x = 0.14;
    barrelGroup.add(foregrip);
    foregripGeo.dispose();

    // Flared Bubble-Diffuser Bell Muzzle (zero obstruction ahead of muzzleZ)
    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzleRear, 0],
        [L.rNozzleRear * 1.18, L.nozzleLen * 0.25],
        [L.rNozzleFront * 0.86, L.nozzleLen * 0.58],
        [L.rNozzleFront, L.nozzleLen * 0.86],
        [L.rNozzleFront * 0.90, L.nozzleLen],
        [L.rBarrel * 0.72, L.nozzleLen * 0.92],
        [0, L.nozzleLen * 0.76]
    ], lodSeg(22, 14));
    const nozzleMesh = markNamedPart(makeMesh('bubble_diffuser_muzzle', nozzleGeo, matShell));
    nozzleMesh.rotation.x = Math.PI * 0.5;
    nozzleMesh.position.set(0, L.barrelY, L.barrelEndZ - 0.006 * S);
    barrelGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    const muzzleGlowRingGeo = new THREE.TorusGeometry(L.rNozzleFront * 0.84, 0.0065 * S, 8, lodSeg(22, 14));
    const muzzleGlowRing = makeMesh('muzzle_stasis_ring', muzzleGlowRingGeo, matCore, false);
    muzzleGlowRing.position.set(0, L.barrelY, L.barrelEndZ + L.nozzleLen * 0.82);
    barrelGroup.add(muzzleGlowRing);
    muzzleGlowRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.056 * S, 0.005 * S, 2, 2.4));
        const prong = makeMesh(`muzzle_vane_${i + 1}`, prongGeo, matTrim);
        prong.position.set(
            Math.cos(ang) * (L.rNozzleFront * 0.88),
            L.barrelY + Math.sin(ang) * (L.rNozzleFront * 0.88),
            L.barrelEndZ + L.nozzleLen * 0.50
        );
        prong.rotation.z = ang;
        barrelGroup.add(prong);
        prongGeo.dispose();
    }
    animGroup.add(barrelGroup);

    // 7. Structure Knob: Cryo Reflex Optic (`hasOptic`)
    if (L.hasOptic) {
        const opticGroup = markNamedPart(makeGroup('cryo_reflex_optic'));
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.095 * S, 0.005 * S, 2, 2.4));
        const rail = makeMesh('optic_mount_rail', railGeo, matFrame);
        rail.position.set(0, L.recY + L.recH * 0.50, -0.008 * S);
        opticGroup.add(rail);
        railGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.030 * S, 0], [0.030 * S, 0], [0.034 * S, 0.044 * S], [0.020 * S, 0.058 * S],
            [-0.020 * S, 0.058 * S], [-0.034 * S, 0.044 * S]
        ], 0.052 * S, 0.006 * S, {
            axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2,
            holes: [[[-0.018 * S, 0.012 * S], [0.018 * S, 0.012 * S], [0.020 * S, 0.038 * S], [-0.020 * S, 0.038 * S]]]
        }), 0.12);
        const hood = makeMesh('optic_reflex_hood', hoodGeo, matTrim);
        hood.position.set(0, L.recY + L.recH * 0.52, -0.008 * S);
        opticGroup.add(hood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.034 * S, 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.2);
        const lens = makeMesh('optic_holo_lens', lensGeo, matGlass, false);
        lens.position.set(0, L.recY + L.recH * 0.52 + 0.025 * S, -0.006 * S);
        opticGroup.add(lens);
        lensGeo.dispose();
        animGroup.add(opticGroup);
    }

    // 8. Structure Knob: Twin Pressurized Cryo Side Canisters & Coolant Hoses (`hasSideCanisters`)
    if (L.hasSideCanisters) {
        const canGroup = markNamedPart(makeGroup('cryo_side_canisters'));
        const rCanister = 0.024 * S;
        const canLen = 0.135 * S;
        for (const sx of [-1, 1]) {
            const cx = sx * (L.recW * 0.5 + rCanister * 0.92);
            const cy = L.recY - 0.018 * S;
            const cz = L.recZ + 0.085 * S;
            const canGeo = makeLatheProfile([
                [0, 0], [rCanister * 0.85, 0], [rCanister, 0.016 * S],
                [rCanister, canLen - 0.016 * S], [rCanister * 0.85, canLen], [0, canLen]
            ], lodSeg(14, 10));
            const can = makeMesh(`cryo_canister_${sx > 0 ? 'l' : 'r'}`, canGeo, matShell);
            can.rotation.x = Math.PI * 0.5;
            can.position.set(cx, cy, cz - canLen * 0.5);
            canGroup.add(can);
            canGeo.dispose();

            const collar = makeStrutBetween(`canister_clamp_${sx > 0 ? 'l' : 'r'}`, [sx * L.recW * 0.35, cy, cz], [cx, cy, cz], 0.012 * S, matBrass, { embed: 0.01 * S, parent: canGroup });
            collar.castShadow = true;

            const hoseGeo = makeTaperedTube([
                [cx, cy + 0.006 * S, cz - canLen * 0.44],
                [cx + sx * 0.018 * S, cy + 0.042 * S, L.chamberZ],
                [sx * L.rChamber * 0.72, L.chamberY - 0.012 * S, L.chamberZ]
            ], 0.0068 * S, lodSeg(12, 8), lodSeg(8, 6), { profile: 'round' });
            canGroup.add(makeMesh(`cryo_coolant_hose_${sx > 0 ? 'l' : 'r'}`, hoseGeo, matGrip));
            hoseGeo.dispose();
        }
        animGroup.add(canGroup);
    }

    // 9. Oversized Chunky Vinyl Rivets on Receiver & Stock
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const rivetZPositions = [-0.025 * S, 0.195 * S];
    for (const sx of [-1, 1]) {
        for (let i = 0; i < rivetZPositions.length; i++) {
            const riv = makeMesh(`receiver_rivet_${sx > 0 ? 'l' : 'r'}_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recW * 0.50), L.recY + L.recH * 0.28, rivetZPositions[i]);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 10. Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.recY + L.recH * 0.54, -0.008 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_rifle_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_rifle_grip', type: 'box', parentNode: animGroup,
        center: [0, -0.01 * S, -0.005 * S], halfExtents: [0.032 * S, 0.075 * S, 0.042 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
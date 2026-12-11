// Asset: scifi_pulse_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky stylized sci-fi pulse rifle with prismatic recoil slide,
// detachable plasma cell, rotating energy core, and modular optics/underbarrel.

export const meta = {
    id: 'scifi_pulse_rifle',
    name: 'Sci-Fi Pulse Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'rifle', 'pulse_rifle', 'scifi', 'trooper', 'firearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'tactical_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.40, min: 0.30, max: 0.52, step: 0.04 },
        opticStyle: { type: 'select', group: 'structure', default: 'holo_sight', options: ['holo_sight', 'recon_scope', 'iron_sights'] },
        hasUnderbarrelModule: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Pulse Rifle', values: { colorway: 'vanguard_white', accentColor: '', barrelLength: 0.40, opticStyle: 'holo_sight', hasUnderbarrelModule: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB Pulse Carbine', values: { colorway: 'tactical_slate', accentColor: '', barrelLength: 0.30, opticStyle: 'iron_sights', hasUnderbarrelModule: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy DMR Marksman', values: { colorway: 'hazard_amber', accentColor: '', barrelLength: 0.52, opticStyle: 'recon_scope', hasUnderbarrelModule: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Ops', values: { colorway: 'tactical_slate', accentColor: '#00E5FF', barrelLength: 0.44, opticStyle: 'holo_sight', hasUnderbarrelModule: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Recon Rifle', values: { colorway: 'vanguard_white', accentColor: '#FF3B6B', barrelLength: 0.48, opticStyle: 'recon_scope', hasUnderbarrelModule: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_trooper_hero', 'plasma_energy_cell', 'tactical_holo_crate', 'pulse_bolt_projectile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'tactical_slate', 'hazard_amber'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.30, 0.52, 0.40);
    const opticStyle = pick(options.opticStyle, ['holo_sight', 'recon_scope', 'iron_sights'], 'holo_sight');
    const hasUnderbarrelModule = options.hasUnderbarrelModule !== undefined ? Boolean(options.hasUnderbarrelModule) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, opticStyle, hasUnderbarrelModule, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        vanguard_white: { body: '#E6ECF2', frame: '#343C46', steel: '#AEB9C6', coil: '#D4A24C', rubber: '#262B33', glow: '#00E5FF' },
        tactical_slate: { body: '#4A5564', frame: '#252B34', steel: '#9AA6B4', coil: '#C68B46', rubber: '#1F2329', glow: '#38BDF8' },
        hazard_amber: { body: '#D98E2B', frame: '#2D323B', steel: '#A8B3C0', coil: '#E0B25A', rubber: '#23272E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLenS = barrelLength * S;
    const handguardStartZ = 0.24 * S;
    const handguardLen = barrelLenS * 0.66;
    const handguardEndZ = handguardStartZ + handguardLen;
    const muzzleZ = handguardStartZ + barrelLenS;

    const L = strictLayout({
        S,
        barrelLen: barrelLenS,
        stockLen: 0.25 * S,
        recW: 0.084 * S,
        lowRecW: 0.070 * S,
        barrelY: 0.162 * S,
        railY: 0.214 * S,
        rGrip: 0.024 * S,
        rBarrel: 0.017 * S,
        rCoil: 0.025 * S,
        handguardStartZ,
        handguardLen,
        handguardEndZ,
        muzzleZ,
        foregripZ: handguardStartZ + handguardLen * 0.52,
        foregripY: 0.072 * S,
        recoilStroke: 0.044 * S
    });

    const matBody = makeMat('mat_rifle_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.12, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_rifle_frame', 'metal_hardware', { color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matSteel = makeMat('mat_rifle_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matCoil = makeMat('mat_rifle_coil', 'metal_hardware', { color: pal.coil, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matRubber = makeMat('mat_rifle_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGrip = makeMat('mat_rifle_grip', 'secondary_trim', { color: pal.rubber, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip' });
    const matGlass = makeMat('mat_rifle_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.46, depthWrite: false });
    const matGlow = makeMat('mat_rifle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rifle_body) matByName.mat_rifle_body.color.set(p.body);
        if (matByName.mat_rifle_frame) matByName.mat_rifle_frame.color.set(p.frame);
        if (matByName.mat_rifle_steel) matByName.mat_rifle_steel.color.set(p.steel);
        if (matByName.mat_rifle_coil) matByName.mat_rifle_coil.color.set(p.coil);
        if (matByName.mat_rifle_rubber) matByName.mat_rifle_rubber.color.set(p.rubber);
        if (matByName.mat_rifle_grip) matByName.mat_rifle_grip.color.set(p.rubber);
        if (matByName.mat_rifle_glow) {
            matByName.mat_rifle_glow.color.set(g);
            setDayEmissive(matByName.mat_rifle_glow, g, 0.38);
            setNightEmissive(matByName.mat_rifle_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered around grip-center [0, 0, 0])
    const gripProfile = [
        [0, -0.095 * S], [L.rGrip * 1.18, -0.092 * S], [L.rGrip * 1.12, -0.068 * S],
        [L.rGrip * 0.96, -0.020 * S], [L.rGrip * 1.04, 0.025 * S], [L.rGrip * 0.94, 0.072 * S],
        [0, 0.076 * S]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 14, [0.82, 1.0, 1.24]);
    const gripMesh = markNamedPart(makeMesh('rifle_pistol_grip', gripGeo, matGrip));
    gripMesh.rotation.x = 0.24;
    gripMesh.position.set(0, -0.004 * S, -0.002 * S);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.064 * S, 0.007 * S, 2, 2.5));
    const gripCap = makeMesh('rifle_grip_pommel', gripCapGeo, matFrame);
    gripCap.rotation.x = 0.24;
    gripCap.position.set(0, -0.096 * S, -0.026 * S);
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    const triggerGuardGeo = makeTaperedTube([
        [0, -0.024 * S, 0.016 * S],
        [0, -0.022 * S, 0.072 * S],
        [0, 0.004 * S, 0.104 * S],
        [0, 0.064 * S, 0.108 * S]
    ], 0.0068 * S, 12, 8, { profile: 'rect', aspect: 1.55 });
    animGroup.add(makeMesh('rifle_trigger_guard', triggerGuardGeo, matFrame));
    triggerGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [-0.006 * S, 0.022 * S], [0.006 * S, 0.022 * S], [0.002 * S, -0.004 * S],
        [-0.012 * S, -0.024 * S], [-0.018 * S, -0.018 * S], [-0.008 * S, -0.002 * S]
    ], 0.009 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 });
    const triggerMesh = makeMesh('rifle_trigger', triggerGeo, matCoil);
    triggerMesh.position.set(0, 0.036 * S, 0.058 * S);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Lower & Upper Receiver Core + Sculpted Armor Shroud
    const lowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.055 * S, 0.060 * S], [0.045 * S, 0.056 * S], [0.115 * S, 0.058 * S],
        [0.135 * S, 0.036 * S], [0.215 * S, 0.044 * S], [0.245 * S, 0.078 * S],
        [0.252 * S, 0.132 * S], [-0.058 * S, 0.132 * S]
    ], L.lowRecW, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const lowerRec = markNamedPart(makeMesh('rifle_lower_receiver', lowerGeo, matFrame));
    animGroup.add(lowerRec);
    lowerGeo.dispose();

    const upperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.068 * S, 0.124 * S], [0.258 * S, 0.124 * S], [0.268 * S, 0.168 * S],
        [0.248 * S, 0.208 * S], [-0.036 * S, 0.208 * S], [-0.072 * S, 0.178 * S]
    ], L.recW, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const upperRec = markNamedPart(makeMesh('rifle_upper_receiver', upperGeo, matBody));
    animGroup.add(upperRec);
    upperGeo.dispose();

    const sideBayGeoL = makeRecessedPanel(0.022 * S, 0.054 * S, 0.132 * S, 0.009 * S, 0.012 * S, 0.0035 * S, { upAxis: '+x' });
    const sideBayL = makeMesh('rifle_core_bay_l', sideBayGeoL, matFrame);
    sideBayL.position.set(L.recW * 0.5 + 0.002 * S, 0.164 * S, 0.105 * S);
    animGroup.add(sideBayL);
    sideBayGeoL.dispose();

    const sideBayGeoR = makeRecessedPanel(0.022 * S, 0.054 * S, 0.132 * S, 0.009 * S, 0.012 * S, 0.0035 * S, { upAxis: '-x' });
    const sideBayR = makeMesh('rifle_core_bay_r', sideBayGeoR, matFrame);
    sideBayR.position.set(-L.recW * 0.5 - 0.002 * S, 0.164 * S, 0.105 * S);
    animGroup.add(sideBayR);
    sideBayGeoR.dispose();

    // 3. Rotating Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.164 * S, 0.105 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    coreCrystalGeo.scale(1.68, 0.72, 1.85);
    corePivot.add(makeMesh('rifle_energy_core', coreCrystalGeo, matGlow, false));
    coreCrystalGeo.dispose();

    const coreCapGeo = makeLatheProfile([
        [0, -0.008 * S], [0.020 * S, -0.008 * S], [0.022 * S, 0], [0.020 * S, 0.008 * S], [0, 0.008 * S]
    ], 10);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`rifle_core_cap_${sz > 0 ? 'f' : 'b'}`, coreCapGeo, matCoil);
        cap.rotation.x = Math.PI * 0.5;
        cap.position.set(0, 0, sz * 0.048 * S);
        corePivot.add(cap);
    }
    coreCapGeo.dispose();

    // 4. Prismatic Recoil Slide Assembly (-Z backward stroke)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, 0.194 * S, 0.115 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);
    const slideCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, 0.030 * S, 0.145 * S, 0.008 * S, 2, 2.5));
    slideOffset.add(makeMesh('rifle_bolt_shroud', slideCoverGeo, matSteel));
    slideCoverGeo.dispose();

    const ventRibGeo = makeRoundedBox(L.recW * 0.94, 0.010 * S, 0.016 * S, 0.003 * S, 2, 2.4);
    for (const [i, dz] of [-0.040, 0, 0.040].entries()) {
        const rib = makeMesh(`rifle_slide_rib_${i}`, ventRibGeo, matFrame);
        rib.position.set(0, 0.004 * S, dz * S);
        slideOffset.add(rib);
    }
    ventRibGeo.dispose();

    const chargeHandleGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0.002 * S], [0.007 * S, 0.026 * S],
        [0.013 * S, 0.030 * S], [0.013 * S, 0.042 * S], [0, 0.045 * S]
    ], 10);
    const chargeHandle = makeMesh('rifle_charging_handle', chargeHandleGeo, matCoil);
    chargeHandle.rotation.z = -Math.PI * 0.5;
    chargeHandle.position.set(L.recW * 0.40, 0.002 * S, 0.042 * S);
    slideOffset.add(chargeHandle);
    chargeHandleGeo.dispose();

    // 5. Detachable Plasma Cell Magazine (mag_pivot)
    const magPivot = markNamedPart(mountPivotAtLocal('mag_pivot', animGroup, [0, 0.052 * S, 0.172 * S], {
        role: 'magazine_eject', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.13 * S, 0] }, defaultOpenRatio: 0
    }));
    const magOffset = makeOffsetGroup(magPivot, 'mag_offset', [-0.14, 0, 0], [0, 0, 0]);
    const magBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.135 * S, 0.070 * S, 0.009 * S, 2, 2.5));
    const magBody = makeMesh('rifle_plasma_cell', magBodyGeo, matFrame);
    magBody.position.set(0, -0.048 * S, 0);
    magOffset.add(magBody);
    magBodyGeo.dispose();

    const magPadGeo = makeRoundedBox(0.058 * S, 0.026 * S, 0.078 * S, 0.008 * S, 2, 2.5);
    const magPad = makeMesh('rifle_mag_bumper', magPadGeo, matRubber);
    magPad.position.set(0, -0.114 * S, 0);
    magOffset.add(magPad);
    magPadGeo.dispose();

    const magGlowGeo = makeRoundedBox(0.056 * S, 0.068 * S, 0.014 * S, 0.003 * S, 2, 2.2);
    const magGlow = makeMesh('rifle_mag_charge_strip', magGlowGeo, matGlow, false);
    magGlow.position.set(0, -0.052 * S, 0.016 * S);
    magOffset.add(magGlow);
    magGlowGeo.dispose();

    // 6. Sculpted Skeletal Shoulder Stock (-Z behind grip)
    const stockEndZ = -0.048 * S - L.stockLen;
    const stockUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, 0.194 * S], [-0.048 * S, 0.132 * S],
        [stockEndZ + 0.022 * S, 0.104 * S], [stockEndZ + 0.022 * S, 0.184 * S],
        [-0.125 * S, 0.196 * S]
    ], 0.056 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const stockUpper = markNamedPart(makeMesh('rifle_stock_body', stockUpperGeo, matBody));
    animGroup.add(stockUpper);
    stockUpperGeo.dispose();

    const cheekPadGeo = makeRoundedBox(0.064 * S, 0.026 * S, L.stockLen * 0.56, 0.009 * S, 2, 2.5);
    const cheekPad = makeMesh('rifle_cheek_riser', cheekPadGeo, matRubber);
    cheekPad.position.set(0, 0.198 * S, -0.058 * S - L.stockLen * 0.44);
    animGroup.add(cheekPad);
    cheekPadGeo.dispose();

    const stockStrut = makeStrutBetween(
        'rifle_stock_lower_strut',
        [0, 0.088 * S, -0.045 * S],
        [0, 0.048 * S, stockEndZ + 0.026 * S],
        [0.014 * S, 0.016 * S],
        matFrame,
        { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(stockStrut);

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.158 * S, 0.036 * S, 0.012 * S, 2, 2.5));
    const buttpad = markNamedPart(makeMesh('rifle_buttpad', buttpadGeo, matRubber));
    buttpad.position.set(0, 0.114 * S, stockEndZ + 0.008 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const slingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const slingLoop = makeMesh('rifle_sling_loop', slingGeo, matSteel);
    slingLoop.rotation.y = Math.PI * 0.5;
    slingLoop.position.set(0, 0.034 * S, stockEndZ + 0.045 * S);
    animGroup.add(slingLoop);
    slingGeo.dispose();

    // 7. Rear Ammo HUD Housing + 512px Holographic Counter & Side Emblem Decals
    const hudBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.070 * S, 0.048 * S, 0.046 * S, 0.008 * S, 2, 2.5));
    const hudBox = markNamedPart(makeMesh('rifle_rear_hud_housing', hudBoxGeo, matFrame));
    hudBox.position.set(0, 0.194 * S, -0.066 * S);
    animGroup.add(hudBox);
    hudBoxGeo.dispose();

    const hudDecalMat = makeCanvasDecal('mat_rifle_ammo_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1320';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 170px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('32', w * 0.5, h * 0.44, w * 0.82);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('PULSE MK-IV', w * 0.5, h * 0.78, w * 0.82);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#1E293B';
            ctx2d.fillRect(46 + i * 72, h * 0.86, 56, 20);
        }
    }, {
        width: 512, height: 340, roughness: 0.18, metalness: 0.10, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('rifle_ammo_counter_decal', hudBox, hudDecalMat, [0.056 * S, 0.036 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const sideEmblemMat = makeCanvasDecal('mat_rifle_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(16, 40, w - 32, h - 80);
        ctx2d.fillStyle = pal.coil;
        ctx2d.fillRect(28, 56, 26, h - 112);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PR-04', 76, h * 0.45, w - 104);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('COIL-SYNC', 76, h * 0.68, w - 104);
    }, { width: 384, height: 192, roughness: 0.35, metalness: 0.20 });
    mountSurfaceDecal('rifle_side_stencil_decal', upperRec, sideEmblemMat, [0.105 * S, 0.048 * S], {
        face: '+x', offsetUV: [-0.015 * S, 0.002 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Vented Handguard, Accelerator Coils & Ergonomic Foregrip
    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.088 * S, L.handguardLen, 0.014 * S, 2, 2.55));
    const handguard = markNamedPart(makeMesh('rifle_handguard', hgGeo, matBody));
    handguard.position.set(0, 0.148 * S, L.handguardStartZ + L.handguardLen * 0.5);
    animGroup.add(handguard);
    hgGeo.dispose();

    const hgLowerGeo = makeRoundedBox(0.058 * S, 0.032 * S, L.handguardLen * 0.92, 0.009 * S, 2, 2.4);
    const hgLower = makeMesh('rifle_handguard_underplate', hgLowerGeo, matFrame);
    hgLower.position.set(0, 0.102 * S, L.handguardStartZ + L.handguardLen * 0.5);
    animGroup.add(hgLower);
    hgLowerGeo.dispose();

    const coilGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rCoil, -0.010 * S], [L.rCoil * 1.18, -0.005 * S],
        [L.rCoil * 1.18, 0.005 * S], [L.rCoil, 0.010 * S], [0, 0.010 * S]
    ], 12);
    for (let i = 0; i < 3; i++) {
        const zCoil = L.handguardStartZ + L.handguardLen * (0.24 + i * 0.26);
        const coil = makeMesh(`rifle_accel_coil_${i}`, coilGeo, matCoil);
        coil.rotation.x = Math.PI * 0.5;
        coil.position.set(0, L.barrelY, zCoil);
        animGroup.add(coil);
    }
    coilGeo.dispose();

    const conduitGeo = makeRoundedBox(0.010 * S, 0.012 * S, L.handguardLen * 0.78, 0.003 * S, 2, 2.2);
    const sideRailGeo = makeRoundedBox(0.014 * S, 0.018 * S, L.handguardLen * 0.64, 0.004 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const conduit = makeMesh(`rifle_plasma_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matGlow, false);
        conduit.position.set(sx * 0.036 * S, 0.168 * S, L.handguardStartZ + L.handguardLen * 0.5);
        animGroup.add(conduit);

        const rail = makeMesh(`rifle_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matSteel);
        rail.position.set(sx * 0.040 * S, 0.134 * S, L.handguardStartZ + L.handguardLen * 0.52);
        animGroup.add(rail);
    }
    conduitGeo.dispose();
    sideRailGeo.dispose();

    const foregripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, 0.022 * S], [0.044 * S, 0.022 * S],
        [0.034 * S, -0.018 * S], [-0.018 * S, -0.026 * S], [-0.042 * S, -0.008 * S]
    ], 0.042 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.10);
    const foregrip = markNamedPart(makeMesh('rifle_angled_foregrip', foregripGeo, matRubber));
    foregrip.position.set(0, L.foregripY + 0.016 * S, L.foregripZ);
    animGroup.add(foregrip);
    foregripGeo.dispose();

    // 9. Fluted Heavy Barrel & Oversized Muzzle Brake (Zero-Obstruction +Z Bore Corridor)
    const exposedBarrelLen = L.muzzleZ - (L.handguardEndZ - 0.04 * S);
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.15, 0], [L.rBarrel * 1.15, exposedBarrelLen * 0.55],
        [L.rBarrel * 0.92, exposedBarrelLen * 0.62], [L.rBarrel * 0.92, exposedBarrelLen - 0.008 * S],
        [L.rBarrel * 1.05, exposedBarrelLen], [0, exposedBarrelLen]
    ], 14);
    const barrelMesh = markNamedPart(makeMesh('rifle_barrel', barrelGeo, matSteel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.handguardEndZ - 0.04 * S);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const brakeLen = 0.072 * S;
    const brakeCenterZ = L.muzzleZ - brakeLen * 0.5;
    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, brakeLen, 0.011 * S, 2, 2.5));
    const muzzleBrake = markNamedPart(makeMesh('rifle_muzzle_brake', brakeGeo, matFrame));
    muzzleBrake.position.set(0, L.barrelY, brakeCenterZ);
    animGroup.add(muzzleBrake);
    brakeGeo.dispose();

    const finGeo = makeBeveledExtrude([
        [-0.032 * S, -0.020 * S], [0.030 * S, -0.014 * S], [0.034 * S, 0.014 * S], [-0.032 * S, 0.020 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`rifle_muzzle_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matCoil);
        fin.position.set(sx * 0.029 * S, L.barrelY, brakeCenterZ);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 10. Top Picatinny Rail & Modular Optics (opticStyle structure knob)
    const topRailLen = (L.handguardEndZ - 0.02 * S) - 0.01 * S;
    const topRailGeo = makeRoundedBox(0.034 * S, 0.016 * S, topRailLen, 0.004 * S, 2, 2.3);
    const topRail = markNamedPart(makeMesh('rifle_top_rail', topRailGeo, matSteel));
    topRail.position.set(0, L.railY, 0.01 * S + topRailLen * 0.5);
    animGroup.add(topRail);
    topRailGeo.dispose();

    const opticZ = 0.135 * S;
    if (opticStyle === 'holo_sight') {
        const holoBaseGeo = makeRoundedBox(0.048 * S, 0.024 * S, 0.112 * S, 0.006 * S, 2, 2.4);
        const holoBase = markNamedPart(makeMesh('rifle_holo_base', holoBaseGeo, matFrame));
        holoBase.position.set(0, L.railY + 0.016 * S, opticZ);
        animGroup.add(holoBase);
        holoBaseGeo.dispose();

        const holoHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.048 * S, 0], [0.048 * S, 0], [0.036 * S, 0.062 * S],
            [-0.036 * S, 0.062 * S]
        ], 0.056 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2,
            holes: [[[-0.034 * S, 0.012 * S], [0.034 * S, 0.012 * S], [0.026 * S, 0.050 * S], [-0.026 * S, 0.050 * S]]]
        }), 0.12);
        const holoHood = markNamedPart(makeMesh('rifle_holo_hood', holoHoodGeo, matBody));
        holoHood.position.set(0, L.railY + 0.024 * S, opticZ);
        animGroup.add(holoHood);
        holoHoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.042 * S, 0.036 * S, 0.005 * S, 0.002 * S, 2, 2.0);
        const holoGlass = makeMesh('rifle_holo_lens', lensGeo, matGlass, false);
        holoGlass.position.set(0, L.railY + 0.054 * S, opticZ + 0.004 * S);
        animGroup.add(holoGlass);
        lensGeo.dispose();

        const retGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        const reticle = makeMesh('rifle_holo_reticle', retGeo, matGlow, false);
        reticle.position.set(0, L.railY + 0.054 * S, opticZ + 0.004 * S);
        animGroup.add(reticle);
        retGeo.dispose();
    } else if (opticStyle === 'recon_scope') {
        const rScope = 0.024 * S;
        const scopeGeo = makeLatheProfile([
            [0, -0.115 * S], [rScope * 0.96, -0.115 * S], [rScope * 0.96, -0.072 * S],
            [rScope * 0.72, -0.055 * S], [rScope * 0.72, 0.055 * S],
            [rScope * 1.18, 0.078 * S], [rScope * 1.18, 0.128 * S], [0, 0.128 * S]
        ], 14);
        const scopeTube = markNamedPart(makeMesh('rifle_recon_scope', scopeGeo, matFrame));
        scopeTube.rotation.x = Math.PI * 0.5;
        scopeTube.position.set(0, L.railY + 0.050 * S, opticZ + 0.020 * S);
        animGroup.add(scopeTube);
        scopeGeo.dispose();

        const ringGeo = makeRoundedBox(0.046 * S, 0.044 * S, 0.022 * S, 0.007 * S, 2, 2.4);
        for (const [i, dz] of [-0.034, 0.042].entries()) {
            const ring = makeMesh(`rifle_scope_ring_${i}`, ringGeo, matSteel);
            ring.position.set(0, L.railY + 0.028 * S, opticZ + dz * S);
            animGroup.add(ring);
        }
        ringGeo.dispose();

        const objLensGeo = makeLatheProfile([[0, -0.003 * S], [rScope * 1.02, -0.003 * S], [rScope * 1.02, 0.003 * S], [0, 0.003 * S]], 12);
        const objLens = makeMesh('rifle_scope_lens', objLensGeo, matGlass, false);
        objLens.rotation.x = Math.PI * 0.5;
        objLens.position.set(0, L.railY + 0.050 * S, opticZ + 0.149 * S);
        animGroup.add(objLens);
        objLensGeo.dispose();

        const turretGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S], [0, 0.016 * S]], 10);
        const turret = makeMesh('rifle_scope_turret', turretGeo, matCoil);
        turret.position.set(0, L.railY + 0.066 * S, opticZ + 0.020 * S);
        animGroup.add(turret);
        turretGeo.dispose();
    } else {
        const sightGeo = makeBeveledExtrude([
            [-0.016 * S, 0], [0.016 * S, 0], [0.012 * S, 0.036 * S], [-0.012 * S, 0.036 * S]
        ], 0.030 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 });
        const rearSight = markNamedPart(makeMesh('rifle_iron_sight_rear', sightGeo, matFrame));
        rearSight.position.set(0, L.railY + 0.006 * S, 0.042 * S);
        animGroup.add(rearSight);

        const frontSight = markNamedPart(makeMesh('rifle_iron_sight_front', sightGeo, matFrame));
        frontSight.position.set(0, L.railY + 0.006 * S, L.handguardEndZ - 0.045 * S);
        animGroup.add(frontSight);
        sightGeo.dispose();
    }

    // 11. Optional Underbarrel Pulse Module & Right-Side Tactical Laser (hasUnderbarrelModule knob)
    if (hasUnderbarrelModule) {
        const podLen = 0.125 * S;
        const podZ = L.handguardEndZ - podLen * 0.44;
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.048 * S, podLen, 0.010 * S, 2, 2.5));
        const podMesh = markNamedPart(makeMesh('rifle_underbarrel_pod', podGeo, matFrame));
        podMesh.position.set(0, 0.078 * S, podZ);
        animGroup.add(podMesh);
        podGeo.dispose();

        const podNozGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.016 * S, 0.032 * S], [0.013 * S, 0.036 * S], [0, 0.036 * S]
        ], 10);
        const podNoz = makeMesh('rifle_underbarrel_emitter', podNozGeo, matSteel);
        podNoz.rotation.x = Math.PI * 0.5;
        podNoz.position.set(0, 0.076 * S, podZ + podLen * 0.44);
        animGroup.add(podNoz);
        podNozGeo.dispose();

        const laserGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.088 * S, 0.006 * S, 2, 2.4);
        const laserBox = markNamedPart(makeMesh('rifle_tactical_laser', laserGeo, matBody));
        laserBox.position.set(-0.052 * S, 0.134 * S, L.handguardStartZ + L.handguardLen * 0.62);
        animGroup.add(laserBox);
        laserGeo.dispose();

        const laserLensGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        const laserLens = makeMesh('rifle_laser_emitter', laserLensGeo, matGlow, false);
        laserLens.position.set(-0.052 * S, 0.134 * S, L.handguardStartZ + L.handguardLen * 0.62 + 0.044 * S);
        animGroup.add(laserLens);
        laserLensGeo.dispose();
    }

    // 12. Standard & Role Sockets + Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railY + 0.008 * S, opticZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, 0.094 * S, L.handguardEndZ - 0.05 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_rifle_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: tactical_assault_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized chunky tactical assault rifle (+Z muzzle, [0,0,0] grip-center)
// Rig: handheld_showcase + prismatic recoil_slide_pivot (-Z stroke) + energy core_pivot

export const meta = {
    id: 'tactical_assault_rifle',
    name: 'Tactical Assault Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'recoil_slide', 'optic_mount'],
    sceneTags: ['weapon', 'rifle', 'firearm', 'tactical', 'scifi_trooper', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'obsidian', options: ['obsidian', 'ranger_od', 'arctic_spec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.48, step: 0.06 },
        opticStyle: { type: 'select', group: 'structure', default: 'holo_sight', options: ['iron_sights', 'holo_sight', 'tactical_scope'] },
        hasSuppressor: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Carbine', values: { finish: 'obsidian', accentColor: '', barrelLength: 0.36, opticStyle: 'holo_sight', hasSuppressor: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB Shorty', values: { finish: 'ranger_od', accentColor: '', barrelLength: 0.24, opticStyle: 'iron_sights', hasSuppressor: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Marksman DMR', values: { finish: 'obsidian', accentColor: '', barrelLength: 0.48, opticStyle: 'tactical_scope', hasSuppressor: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Stealth Night-Ops', values: { finish: 'obsidian', accentColor: '#00E5FF', barrelLength: 0.38, opticStyle: 'holo_sight', hasSuppressor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Recon', values: { finish: 'arctic_spec', accentColor: '#FF9E2C', barrelLength: 0.32, opticStyle: 'tactical_scope', hasSuppressor: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_combat_knife', 'tactical_ammo_crate', 'tactical_holo_optic', 'tactical_smg_carbine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['obsidian', 'ranger_od', 'arctic_spec'], 'obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.24, 0.48, 0.36);
    const opticStyle = pick(options.opticStyle, ['iron_sights', 'holo_sight', 'tactical_scope'], 'holo_sight');
    const hasSuppressor = options.hasSuppressor !== undefined ? Boolean(options.hasSuppressor) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, opticStyle, hasSuppressor, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        obsidian: { receiver: '#3A414A', polymer: '#2A2F36', barrel: '#5E6875', hardware: '#C8A252', rubber: '#1F2328', glow: '#00E5FF' },
        ranger_od: { receiver: '#4C5B46', polymer: '#353C33', barrel: '#5A636E', hardware: '#C49A48', rubber: '#222622', glow: '#FF9E2C' },
        arctic_spec: { receiver: '#D6DEE6', polymer: '#4A5460', barrel: '#6E7A88', hardware: '#D4A24C', rubber: '#262C33', glow: '#2F81F7' }
    };
    const pal = PALETTES[finish] || PALETTES.obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hgLen = barrelLength * 0.64 * S;
    const recFrontZ = 0.215 * S;
    const hgMaxZ = recFrontZ + hgLen;
    const barrelLen = barrelLength * S;
    const barrelMaxZ = recFrontZ + barrelLen;
    const muzzleAttachLen = (hasSuppressor ? 0.145 : 0.068) * S;

    const L = strictLayout({
        S,
        recW: 0.070 * S,
        recLowerH: 0.076 * S,
        recLowerY: 0.076 * S,
        recUpperH: 0.072 * S,
        recUpperY: 0.144 * S,
        recRearZ: -0.055 * S,
        recFrontZ,
        recTopY: 0.180 * S,
        railTopY: 0.200 * S,
        barrelY: 0.146 * S,
        rBarrel: 0.0145 * S,
        rSuppressor: 0.024 * S,
        hgLen,
        hgW: 0.064 * S,
        hgH: 0.074 * S,
        hgMaxZ,
        hgMidZ: recFrontZ + hgLen * 0.5,
        hgBotY: 0.146 * S - 0.037 * S,
        barrelLen,
        barrelMaxZ,
        muzzleAttachLen,
        muzzleZ: barrelMaxZ + muzzleAttachLen,
        stockRearZ: -0.285 * S,
        recoilStroke: 0.062 * S,
        foregripZ: recFrontZ + hgLen * 0.52,
        foregripY: 0.072 * S,
        rScope: 0.022 * S
    });

    const matReceiver = makeMat('mat_ar_receiver', 'primary_surface', {
        color: pal.receiver, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matPolymer = makeMat('mat_ar_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.62, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matBarrel = makeMat('mat_ar_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHardware = makeMat('mat_ar_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_ar_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matLens = makeMat('mat_ar_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_ar_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ar_receiver) matByName.mat_ar_receiver.color.set(p.receiver);
        if (matByName.mat_ar_polymer) matByName.mat_ar_polymer.color.set(p.polymer);
        if (matByName.mat_ar_barrel) matByName.mat_ar_barrel.color.set(p.barrel);
        if (matByName.mat_ar_hardware) matByName.mat_ar_hardware.color.set(p.hardware);
        if (matByName.mat_ar_rubber) matByName.mat_ar_rubber.color.set(p.rubber);
        if (matByName.mat_ar_emissive) {
            matByName.mat_ar_emissive.color.set(g);
            setDayEmissive(matByName.mat_ar_emissive, g, 0.38);
            setNightEmissive(matByName.mat_ar_emissive, g, 1.50);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0])
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.030 * S, 0.056 * S], [0.026 * S, 0.056 * S], [0.022 * S, 0.008 * S],
        [0.008 * S, -0.072 * S], [-0.036 * S, -0.080 * S], [-0.044 * S, -0.015 * S]
    ], 0.044 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    const gripMesh = markNamedPart(makeMesh('rifle_pistol_grip', gripGeo, matRubber));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.052 * S, 0.006 * S, 2, 2.4));
    const gripCap = makeMesh('rifle_grip_basecap', gripCapGeo, matPolymer);
    gripCap.position.set(0, -0.076 * S, -0.014 * S);
    gripCap.rotation.x = 0.16;
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    // Trigger Guard & Trigger
    const tGuardGeo = makeTaperedTube([
        [0, 0.036 * S, 0.018 * S], [0, 0.012 * S, 0.034 * S],
        [0, 0.008 * S, 0.082 * S], [0, 0.044 * S, 0.098 * S]
    ], [0.007 * S, 0.007 * S, 0.007 * S], 12, 8, { profile: 'rect', aspect: 1.5 });
    animGroup.add(makeMesh('rifle_trigger_guard', tGuardGeo, matPolymer));
    tGuardGeo.dispose();

    const triggerGeo = makeTaperedTube([
        [0, 0.050 * S, 0.056 * S], [0, 0.032 * S, 0.054 * S], [0, 0.020 * S, 0.062 * S]
    ], [0.005 * S, 0.0045 * S, 0.0035 * S], 8, 6, { profile: 'rect', aspect: 1.2 });
    animGroup.add(makeMesh('rifle_trigger', triggerGeo, matHardware));
    triggerGeo.dispose();

    // 2. Lower & Upper Receiver Assembly
    const lowerLen = L.recFrontZ - L.recRearZ;
    const lowerMidZ = (L.recFrontZ + L.recRearZ) * 0.5;
    const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.94, L.recLowerH, lowerLen, 0.010 * S, 2, 2.55), 0.12);
    const lowerMesh = markNamedPart(makeMesh('rifle_lower_receiver', lowerGeo, matPolymer));
    lowerMesh.position.set(0, L.recLowerY, lowerMidZ);
    animGroup.add(lowerMesh);
    lowerGeo.dispose();

    const upperLen = lowerLen + 0.016 * S;
    const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recUpperH, upperLen, 0.012 * S, 2, 2.6), 0.14);
    const upperMesh = markNamedPart(makeMesh('rifle_upper_receiver', upperGeo, matReceiver));
    upperMesh.position.set(0, L.recUpperY, lowerMidZ + 0.002 * S);
    animGroup.add(upperMesh);
    upperGeo.dispose();

    // Right-side (-X) Recessed Ejection Port Bay & Left-side (+X) Recessed Detail Bay
    const ejectBayGeo = makeRecessedPanel(0.014 * S, 0.036 * S, 0.095 * S, 0.007 * S, 0.010 * S, 0.003 * S, { upAxis: '-x' });
    const ejectBay = makeMesh('rifle_ejection_port_bay', ejectBayGeo, matPolymer);
    ejectBay.position.set(-L.recW * 0.5 - 0.002 * S, L.recUpperY + 0.004 * S, 0.105 * S);
    animGroup.add(ejectBay);
    ejectBayGeo.dispose();

    const brassDeflGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.3));
    const brassDefl = makeMesh('rifle_brass_deflector', brassDeflGeo, matReceiver);
    brassDefl.position.set(-L.recW * 0.5 - 0.006 * S, L.recUpperY + 0.002 * S, 0.044 * S);
    animGroup.add(brassDefl);
    brassDeflGeo.dispose();

    // Fire Selector & Takedown Pins
    const pinGeo = makeLatheProfile([[0, -0.040 * S], [0.007 * S, -0.040 * S], [0.007 * S, 0.040 * S], [0, 0.040 * S]], 10);
    pinGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, pz] of [0.002 * S, 0.175 * S].entries()) {
        const pin = makeMesh(`rifle_takedown_pin_${idx}`, pinGeo, matHardware);
        pin.position.set(0, L.recLowerY + 0.016 * S, pz);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const selectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.010 * S, 0.026 * S, 0.003 * S, 2, 2.3));
    const selector = makeMesh('rifle_fire_selector', selectorGeo, matHardware);
    selector.position.set(L.recW * 0.48 + 0.004 * S, L.recLowerY + 0.014 * S, 0.026 * S);
    selector.rotation.x = -0.35;
    animGroup.add(selector);
    selectorGeo.dispose();

    // 512px Tactical Designation & Digital Ammo Counter Decal (+X unobstructed left side)
    const hudDecalMat = makeCanvasDecal('mat_ar_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#D8E2EC';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('OP3D-AR4', 28, 82, 260);
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('AUTO // 5.56', 28, 148, 250);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 112px monospace';
        ctx2d.fillText('30', 330, 168, 150);
        ctx2d.fillRect(28, 186, 240, 14);
    }, {
        width: 512, height: 256, roughness: 0.25, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('rifle_receiver_hud_decal', upperMesh, hudDecalMat, [0.115 * S, 0.044 * S], {
        face: '+x', offsetUV: [0.005 * S, 0.002 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Prismatic Recoil Bolt Carrier & Charging Handle (slides strictly -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.recUpperY + 0.004 * S, 0.105 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.024 * S, 0.078 * S, 0.004 * S, 2, 2.4));
    const boltMesh = makeMesh('rifle_bolt_carrier', boltGeo, matHardware);
    boltMesh.position.set(-L.recW * 0.5 + 0.002 * S, 0, 0);
    recoilPivot.add(boltMesh);
    boltGeo.dispose();

    const chHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.4));
    const chHandle = makeMesh('rifle_charging_handle', chHandleGeo, matBarrel);
    chHandle.position.set(L.recW * 0.5 + 0.012 * S, 0.008 * S, -0.025 * S);
    recoilPivot.add(chHandle);
    chHandleGeo.dispose();

    // 4. Curved Magazine Well & High-Cap Tactical Magazine
    const magWellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.056 * S, 0.088 * S, 0.009 * S, 2, 2.4));
    const magWell = markNamedPart(makeMesh('rifle_magwell', magWellGeo, matReceiver));
    magWell.position.set(0, L.recLowerY - 0.026 * S, 0.148 * S);
    animGroup.add(magWell);
    magWellGeo.dispose();

    const magGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.034 * S, 0.020 * S], [0.034 * S, 0.020 * S], [0.044 * S, -0.075 * S],
        [0.062 * S, -0.155 * S], [-0.004 * S, -0.172 * S], [-0.024 * S, -0.080 * S]
    ], 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const magMesh = markNamedPart(makeMesh('rifle_magazine', magGeo, matPolymer));
    magMesh.position.set(0, L.recLowerY - 0.032 * S, 0.148 * S);
    animGroup.add(magMesh);
    magGeo.dispose();

    const magBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.020 * S, 0.074 * S, 0.006 * S, 2, 2.4));
    const magBase = makeMesh('rifle_mag_baseplate', magBaseGeo, matRubber);
    magBase.position.set(0, L.recLowerY - 0.196 * S, 0.178 * S);
    magBase.rotation.x = 0.24;
    animGroup.add(magBase);
    magBaseGeo.dispose();

    // 5. Collapsible Tactical Buttstock & Buffer Tube (strictly z < 0)
    const bufTubeGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.021 * S, 0.165 * S], [0, 0.165 * S]
    ], 14);
    bufTubeGeo.rotateX(-Math.PI * 0.5);
    const bufTube = markNamedPart(makeMesh('rifle_buffer_tube', bufTubeGeo, matBarrel));
    bufTube.position.set(0, L.recUpperY - 0.002 * S, L.recRearZ + 0.012 * S);
    animGroup.add(bufTube);
    bufTubeGeo.dispose();

    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.085 * S, 0.036 * S], [0.085 * S, 0.032 * S], [0.075 * S, -0.028 * S],
        [-0.015 * S, -0.055 * S], [-0.088 * S, -0.105 * S], [-0.095 * S, 0.020 * S]
    ], 0.056 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    const stockMesh = markNamedPart(makeMesh('rifle_buttstock', stockGeo, matPolymer));
    stockMesh.position.set(0, L.recUpperY - 0.004 * S, L.stockRearZ + 0.098 * S);
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.125 * S, 0.010 * S, 2, 2.5));
    const cheekRest = makeMesh('rifle_cheek_rest', cheekGeo, matReceiver);
    cheekRest.position.set(0, L.recUpperY + 0.024 * S, L.stockRearZ + 0.105 * S);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.140 * S, 0.024 * S, 0.008 * S, 2, 2.4));
    const buttpad = markNamedPart(makeMesh('rifle_buttpad', buttpadGeo, matRubber));
    buttpad.position.set(0, L.recUpperY - 0.036 * S, L.stockRearZ);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const stockLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.044 * S, 0.006 * S, 2, 2.3));
    const stockLatch = makeMesh('rifle_stock_latch', stockLatchGeo, matHardware);
    stockLatch.position.set(0, L.recUpperY - 0.046 * S, L.stockRearZ + 0.115 * S);
    animGroup.add(stockLatch);
    stockLatchGeo.dispose();

    // 6. Ventilated Tactical Handguard, Angled Foregrip & Asymmetric Laser Module
    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hgW, L.hgH, L.hgLen + 0.014 * S, 0.013 * S, 2, 2.55), 0.14);
    const hgMesh = markNamedPart(makeMesh('rifle_handguard', hgGeo, matReceiver));
    hgMesh.position.set(0, L.barrelY, L.hgMidZ - 0.004 * S);
    animGroup.add(hgMesh);
    hgGeo.dispose();

    const slotCount = Math.max(2, Math.floor(L.hgLen / (0.068 * S)));
    const slotGeoL = makeRecessedPanel(0.010 * S, 0.024 * S, 0.042 * S, 0.005 * S, 0.007 * S, 0.002 * S, { upAxis: '+x' });
    const slotGeoR = makeRecessedPanel(0.010 * S, 0.024 * S, 0.042 * S, 0.005 * S, 0.007 * S, 0.002 * S, { upAxis: '-x' });
    for (let i = 0; i < slotCount; i++) {
        const u = (i + 0.5) / slotCount;
        const sz = L.recFrontZ + 0.018 * S + u * (L.hgLen - 0.036 * S);
        const ventL = makeMesh(`rifle_hg_vent_l_${i}`, slotGeoL, matPolymer);
        ventL.position.set(L.hgW * 0.5 + 0.001 * S, L.barrelY, sz);
        animGroup.add(ventL);
        const ventR = makeMesh(`rifle_hg_vent_r_${i}`, slotGeoR, matPolymer);
        ventR.position.set(-L.hgW * 0.5 - 0.001 * S, L.barrelY, sz);
        animGroup.add(ventR);
    }
    slotGeoL.dispose();
    slotGeoR.dispose();

    // Angled Foregrip / Handstop at grip_offhand
    const afgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.046 * S, 0.014 * S], [0.046 * S, 0.014 * S], [0.034 * S, -0.026 * S],
        [0.012 * S, -0.056 * S], [-0.018 * S, -0.052 * S], [-0.036 * S, -0.012 * S]
    ], 0.036 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const afgMesh = markNamedPart(makeMesh('rifle_angled_foregrip', afgGeo, matRubber));
    afgMesh.position.set(0, L.hgBotY - 0.004 * S, L.foregripZ);
    animGroup.add(afgMesh);
    afgGeo.dispose();

    // Asymmetric Right-Side (-X) Tactical Laser PEQ Box
    const peqGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.068 * S, 0.006 * S, 2, 2.4));
    const peqMesh = markNamedPart(makeMesh('rifle_laser_module', peqGeo, matPolymer));
    peqMesh.position.set(-L.hgW * 0.5 - 0.010 * S, L.barrelY + 0.004 * S, L.hgMaxZ - 0.048 * S);
    animGroup.add(peqMesh);
    peqGeo.dispose();

    const peqLensGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.008 * S], [0, 0.008 * S]], 10);
    peqLensGeo.rotateX(Math.PI * 0.5);
    const peqLens = makeMesh('rifle_laser_emitter', peqLensGeo, matEmissive, false);
    peqLens.position.set(-L.hgW * 0.5 - 0.012 * S, L.barrelY + 0.006 * S, L.hgMaxZ - 0.016 * S);
    animGroup.add(peqLens);
    peqLensGeo.dispose();

    // Full-Length Top Picatinny Rail
    const railLen = L.hgMaxZ - (L.recRearZ + 0.012 * S);
    const railMidZ = (L.hgMaxZ + L.recRearZ + 0.012 * S) * 0.5;
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, railLen, 0.004 * S, 2, 2.4));
    const railBase = markNamedPart(makeMesh('rifle_top_rail', railBaseGeo, matPolymer));
    railBase.position.set(0, L.recTopY + 0.006 * S, railMidZ);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const ribCount = Math.min(14, Math.max(6, Math.floor(railLen / (0.032 * S))));
    const ribGeo = makeRoundedBox(0.040 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < ribCount; i++) {
        const u = (i + 0.5) / ribCount;
        const rz = L.recRearZ + 0.022 * S + u * (railLen - 0.020 * S);
        const rib = makeMesh(`rifle_rail_lug_${i}`, ribGeo, matBarrel);
        rib.position.set(0, L.recTopY + 0.014 * S, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 7. Precision Barrel, Gas Block & Muzzle Attachment (Zero-Obstruction +Z Bore Corridor)
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.25, 0], [L.rBarrel * 1.25, L.barrelLen * 0.55],
        [L.rBarrel, L.barrelLen * 0.62], [L.rBarrel, L.barrelLen * 0.94],
        [L.rBarrel * 1.12, L.barrelLen * 0.96], [L.rBarrel * 1.12, L.barrelLen], [0, L.barrelLen]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('rifle_barrel', barrelGeo, matBarrel));
    barrelMesh.position.set(0, L.barrelY, L.recFrontZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const gasBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.038 * S, 0.006 * S, 2, 2.4));
    const gasBlock = makeMesh('rifle_gas_block', gasBlockGeo, matPolymer);
    gasBlock.position.set(0, L.barrelY + 0.012 * S, L.hgMaxZ + 0.014 * S);
    animGroup.add(gasBlock);
    gasBlockGeo.dispose();

    if (hasSuppressor) {
        const supGeo = makeLatheProfile([
            [0, 0], [L.rSuppressor * 1.12, 0], [L.rSuppressor * 1.12, 0.022 * S],
            [L.rSuppressor, 0.028 * S], [L.rSuppressor, 0.056 * S],
            [L.rSuppressor * 1.06, 0.062 * S], [L.rSuppressor * 1.06, 0.088 * S],
            [L.rSuppressor, 0.094 * S], [L.rSuppressor, L.muzzleAttachLen - 0.010 * S],
            [L.rSuppressor * 0.84, L.muzzleAttachLen], [0, L.muzzleAttachLen]
        ], 18);
        supGeo.rotateX(Math.PI * 0.5);
        const supMesh = markNamedPart(makeMesh('rifle_suppressor', supGeo, matPolymer));
        supMesh.position.set(0, L.barrelY, L.barrelMaxZ - 0.006 * S);
        animGroup.add(supMesh);
        supGeo.dispose();
    } else {
        const brakeGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 1.38, 0], [L.rBarrel * 1.38, 0.020 * S],
            [L.rBarrel * 1.18, 0.024 * S], [L.rBarrel * 1.18, 0.036 * S],
            [L.rBarrel * 1.42, 0.040 * S], [L.rBarrel * 1.42, L.muzzleAttachLen - 0.006 * S],
            [L.rBarrel * 1.15, L.muzzleAttachLen], [0, L.muzzleAttachLen]
        ], 16);
        brakeGeo.rotateX(Math.PI * 0.5);
        const brakeMesh = markNamedPart(makeMesh('rifle_muzzle_brake', brakeGeo, matHardware));
        brakeMesh.position.set(0, L.barrelY, L.barrelMaxZ - 0.004 * S);
        animGroup.add(brakeMesh);
        brakeGeo.dispose();
    }

    // 8. Modular Optic System (structure knob: iron_sights | holo_sight | tactical_scope)
    if (opticStyle === 'iron_sights') {
        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.036 * S, 0.028 * S, 0.006 * S, 2, 2.4));
        const rearSight = markNamedPart(makeMesh('rifle_rear_iron_sight', rearSightGeo, matPolymer));
        rearSight.position.set(0, L.railTopY + 0.014 * S, 0.008 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();

        const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.016 * S, 0], [0.016 * S, 0], [0.010 * S, 0.040 * S], [-0.010 * S, 0.040 * S]
        ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
        const frontSight = markNamedPart(makeMesh('rifle_front_iron_sight', frontSightGeo, matPolymer));
        frontSight.position.set(0, L.railTopY - 0.002 * S, L.hgMaxZ - 0.026 * S);
        animGroup.add(frontSight);
        frontSightGeo.dispose();

        const tritiumGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
        const tritiumDot = makeMesh('rifle_tritium_post', tritiumGeo, matEmissive, false);
        tritiumDot.position.set(0, L.railTopY + 0.032 * S, L.hgMaxZ - 0.026 * S);
        animGroup.add(tritiumDot);
        tritiumGeo.dispose();
    } else if (opticStyle === 'holo_sight') {
        const holoBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.022 * S, 0.105 * S, 0.006 * S, 2, 2.4));
        const holoBase = markNamedPart(makeMesh('rifle_holo_base', holoBaseGeo, matPolymer));
        holoBase.position.set(0, L.railTopY + 0.008 * S, 0.072 * S);
        animGroup.add(holoBase);
        holoBaseGeo.dispose();

        const holoHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.026 * S, 0], [-0.026 * S, 0.044 * S], [-0.014 * S, 0.056 * S],
            [0.014 * S, 0.056 * S], [0.026 * S, 0.044 * S], [0.026 * S, 0],
            [0.018 * S, 0], [0.018 * S, 0.040 * S], [0.010 * S, 0.048 * S],
            [-0.010 * S, 0.048 * S], [-0.018 * S, 0.040 * S], [-0.018 * S, 0]
        ], 0.068 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
        const holoHood = markNamedPart(makeMesh('rifle_holo_hood', holoHoodGeo, matReceiver));
        holoHood.position.set(0, L.railTopY + 0.016 * S, 0.064 * S);
        animGroup.add(holoHood);
        holoHoodGeo.dispose();

        const holoLensGeo = makeRoundedBox(0.034 * S, 0.038 * S, 0.006 * S, 0.002 * S, 1, 2.0);
        const holoLens = makeMesh('rifle_holo_glass', holoLensGeo, matLens, false);
        holoLens.position.set(0, L.railTopY + 0.040 * S, 0.072 * S);
        animGroup.add(holoLens);
        holoLensGeo.dispose();

        const reticleGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        const reticleDot = makeMesh('rifle_holo_reticle', reticleGeo, matEmissive, false);
        reticleDot.position.set(0, L.railTopY + 0.040 * S, 0.070 * S);
        animGroup.add(reticleDot);
        reticleGeo.dispose();
    } else {
        const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.4));
        for (const [idx, rz] of [0.025 * S, 0.125 * S].entries()) {
            const mountRing = makeMesh(`rifle_scope_mount_${idx}`, ringGeo, matPolymer);
            mountRing.position.set(0, L.railTopY + 0.016 * S, rz);
            animGroup.add(mountRing);
        }
        ringGeo.dispose();

        const scopeGeo = makeLatheProfile([
            [0, -0.105 * S], [L.rScope * 1.12, -0.105 * S], [L.rScope * 1.12, -0.055 * S],
            [L.rScope * 0.86, -0.042 * S], [L.rScope * 0.86, 0.048 * S],
            [L.rScope * 1.24, 0.072 * S], [L.rScope * 1.24, 0.128 * S], [0, 0.128 * S]
        ], 18);
        scopeGeo.rotateX(Math.PI * 0.5);
        const scopeMesh = markNamedPart(makeMesh('rifle_tactical_scope', scopeGeo, matReceiver));
        scopeMesh.position.set(0, L.railTopY + 0.042 * S, 0.078 * S);
        animGroup.add(scopeMesh);
        scopeGeo.dispose();

        const turretGeo = makeLatheProfile([[0, 0], [0.012 * S,0.016 * S], [0, 0.016 * S]], 12);
        const topTurret = makeMesh('rifle_scope_turret_top', turretGeo, matHardware);
        topTurret.position.set(0, L.railTopY + 0.058 * S, 0.078 * S);
        animGroup.add(topTurret);

        const sideTurret = makeMesh('rifle_scope_turret_side', turretGeo, matHardware);
        sideTurret.rotation.z = -Math.PI * 0.5;
        sideTurret.position.set(L.rScope * 0.80, L.railTopY + 0.042 * S, 0.078 * S);
        animGroup.add(sideTurret);
        turretGeo.dispose();

        const frontLensGeo = makeLatheProfile([[0, 0], [L.rScope * 1.05, 0], [L.rScope * 1.05, 0.006 * S], [0, 0.006 * S]], 16);
        frontLensGeo.rotateX(Math.PI * 0.5);
        const frontLens = makeMesh('rifle_scope_front_lens', frontLensGeo, matLens, false);
        frontLens.position.set(0, L.railTopY + 0.042 * S, 0.202 * S);
        animGroup.add(frontLens);
        frontLensGeo.dispose();
    }

    // 9. Standard Tactical Power Cell / Energy Core Pivot (<= 10% emissive accent)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recUpperY + 0.008 * S, L.recRearZ - 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    corePivot.add(makeMesh('rifle_status_core', coreGeo, matEmissive, false));
    coreGeo.dispose();

    // 10. Strongly-Bound Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, 0.072 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.hgBotY, L.hgMidZ], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged'] });

    addAutoCollider(animGroup, { name: 'col_tactical_rifle', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
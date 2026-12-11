// Asset: virus_sniper | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Bio-Cybernetic Virus Sniper Rifle — Vinyl Chibi Chunky Hard-Surface Firearm

export const meta = {
    id: 'virus_sniper',
    name: 'Virus Sniper Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'recoil_slide'],
    sceneTags: ['weapon', 'sniper', 'rifle', 'scifi', 'virus', 'biohazard', 'cyberpunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.64, step: 0.04 },
        scopeStyle: { type: 'select', group: 'structure', default: 'bio_optic', options: ['iron_rail', 'bio_optic', 'dual_thermal'] },
        hasBipod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Bio-Lancer', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, scopeStyle: 'bio_optic', hasBipod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Hazmat Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.36, scopeStyle: 'iron_rail', hasBipod: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Quarantine Longshot', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.64, scopeStyle: 'dual_thermal', hasBipod: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Strain Stalker', values: { rarity: 'epic', accentColor: '#39FF14', barrelLength: 0.52, scopeStyle: 'bio_optic', hasBipod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cryo-Viral Recon', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.44, scopeStyle: 'dual_thermal', hasBipod: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bio_virus_canister', 'hazard_scope_ammo', 'cyber_hazmat_trooper', 'toxic_plasma_pistol'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.64, 0.48);
    const scopeStyle = pick(options.scopeStyle, ['iron_rail', 'bio_optic', 'dual_thermal'], 'bio_optic');
    const hasBipod = options.hasBipod !== undefined ? Boolean(options.hasBipod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, scopeStyle, hasBipod, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { body: '#49545E', frame: '#2A3038', steel: '#8B98A6', rubber: '#22262B', trim: '#C8A838', glow: '#39FF14' },
        epic: { body: '#36324A', frame: '#201E2B', steel: '#908BA8', rubber: '#1C1B22', trim: '#7A5AF8', glow: '#00E5FF' },
        legendary: { body: '#3A4642', frame: '#232A28', steel: '#B4C2BC', rubber: '#1E2221', trim: '#D4A24C', glow: '#4CFF2E' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripH: 0.135 * S,
        gripW: 0.044 * S,
        gripD: 0.056 * S,
        stockLen: 0.275 * S,
        receiverW: 0.088 * S,
        receiverH: 0.118 * S,
        receiverLen: 0.315 * S,
        receiverY: 0.106 * S,
        receiverZ: 0.118 * S,
        railTopY: 0.172 * S,
        vialY: 0.132 * S,
        vialZ: 0.122 * S,
        rVial: 0.029 * S,
        vialLen: 0.128 * S,
        barrelY: 0.128 * S,
        slideOriginZ: 0.275 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.020 * S,
        brakeLen: 0.095 * S,
        muzzleZ: (0.275 + barrelLength + 0.095) * S,
        handguardLen: Math.min(barrelLength * 0.54, 0.28) * S,
        handguardY: 0.114 * S,
        handguardZ: (0.275 + Math.min(barrelLength * 0.54, 0.28) * 0.5) * S,
        recoilStroke: 0.052 * S,
        rScope: 0.026 * S,
        scopeY: 0.228 * S,
        scopeZ: 0.125 * S
    });

    const matBody = makeMat('mat_vs_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_vs_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matSteel = makeMat('mat_vs_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_vs_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_vs_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_vs_glass', 'glass_clear', {
        color: '#BCEEFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_vs_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.2, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vs_body) matByName.mat_vs_body.color.set(p.body);
        if (matByName.mat_vs_frame) matByName.mat_vs_frame.color.set(p.frame);
        if (matByName.mat_vs_steel) matByName.mat_vs_steel.color.set(p.steel);
        if (matByName.mat_vs_trim) matByName.mat_vs_trim.color.set(p.trim);
        if (matByName.mat_vs_core) {
            matByName.mat_vs_core.color.set(g);
            setDayEmissive(matByName.mat_vs_core, g, 0.45);
            setNightEmissive(matByName.mat_vs_core, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip & Trigger Assembly (Grip Center strictly at [0, 0, 0])
    const gripGroup = markNamedPart(makeGroup('weapon_grip_assembly'));
    const gripCoreGeo = makeRoundedBox(L.gripW, L.gripH, L.gripD, 0.013 * S, 2, 2.45);
    const gripCore = makeMesh('weapon_pistol_grip', gripCoreGeo, matRubber);
    gripCore.rotation.x = -0.22;
    gripCore.position.set(0, 0, 0);
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripPommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.16, 0.024 * S, L.gripD * 1.18, 0.008 * S, 2, 2.5));
    const gripPommel = makeMesh('weapon_grip_pommel', gripPommelGeo, matFrame);
    gripPommel.rotation.x = -0.22;
    gripPommel.position.set(0, -L.gripH * 0.46, -0.014 * S);
    gripGroup.add(gripPommel);
    gripPommelGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.008 * S, 0.056 * S], [0.098 * S, 0.056 * S], [0.092 * S, 0.010 * S],
        [0.020 * S, 0.010 * S], [0.014 * S, 0.024 * S], [0.076 * S, 0.024 * S],
        [0.080 * S, 0.044 * S], [0.008 * S, 0.044 * S]
    ], 0.018 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const trigGuard = makeMesh('weapon_trigger_guard', trigGuardGeo, matFrame);
    gripGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.048 * S, 0.054 * S], [0.060 * S, 0.054 * S], [0.054 * S, 0.024 * S], [0.044 * S, 0.028 * S]
    ], 0.009 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 });
    const triggerMesh = makeMesh('weapon_trigger', triggerGeo, matTrim);
    gripGroup.add(triggerMesh);
    triggerGeo.dispose();
    animGroup.add(gripGroup);

    // 2. Heavy Skeletal Sniper Stock (z < 0, rich rear detail)
    const stockGroup = markNamedPart(makeGroup('weapon_stock_assembly'));
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.015 * S, 0.145 * S], [-0.015 * S, 0.054 * S], [-0.085 * S, 0.050 * S],
        [-0.175 * S, 0.022 * S], [-L.stockLen, 0.010 * S], [-L.stockLen, 0.142 * S],
        [-0.115 * S, 0.148 * S]
    ], 0.054 * S, 0.009 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2,
        holes: [[
            [-0.082 * S, 0.118 * S], [-0.082 * S, 0.072 * S], [-0.210 * S, 0.044 * S], [-0.210 * S, 0.116 * S]
        ]]
    }), 0.12);
    const stockBody = makeMesh('weapon_stock_body', stockGeo, matBody);
    stockGroup.add(stockBody);
    stockGeo.dispose();

    const cheekPadGeo = makeRoundedBox(0.064 * S, 0.036 * S, 0.135 * S, 0.012 * S, 2, 2.4);
    const cheekPad = makeMesh('weapon_cheek_riser', cheekPadGeo, matRubber);
    cheekPad.position.set(0, 0.156 * S, -0.155 * S);
    stockGroup.add(cheekPad);
    cheekPadGeo.dispose();

    const buttpadGeo = makeRoundedBox(0.066 * S, 0.142 * S, 0.028 * S, 0.010 * S, 2, 2.4);
    const buttpad = makeMesh('weapon_stock_buttpad', buttpadGeo, matRubber);
    buttpad.position.set(0, 0.076 * S, -L.stockLen - 0.006 * S);
    stockGroup.add(buttpad);
    buttpadGeo.dispose();

    const monopodGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.016 * S, 0.014 * S], [0.011 * S, 0.018 * S],
        [0.011 * S, 0.048 * S], [0.014 * S, 0.054 * S], [0, 0.054 * S]
    ], 12);
    const monopod = makeMesh('weapon_stock_monopod', monopodGeo, matSteel);
    monopod.position.set(0, -0.022 * S, -L.stockLen + 0.045 * S);
    stockGroup.add(monopod);
    monopodGeo.dispose();

    const slingLoopGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const slingLoop = makeMesh('weapon_stock_sling_loop', slingLoopGeo, matTrim);
    slingLoop.rotation.y = Math.PI * 0.5;
    slingLoop.position.set(0.032 * S, 0.048 * S, -L.stockLen + 0.042 * S);
    stockGroup.add(slingLoop);
    slingLoopGeo.dispose();
    animGroup.add(stockGroup);

    // 3. Main Receiver, Recessed Bays, Bio-Viral Containment Core & Magazine
    const recvGroup = markNamedPart(makeGroup('weapon_receiver_assembly'));
    const lowerRecvGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.86, 0.072 * S, L.receiverLen, 0.012 * S, 2, 2.55));
    const lowerRecv = makeMesh('weapon_lower_receiver', lowerRecvGeo, matFrame);
    lowerRecv.position.set(0, 0.082 * S, L.receiverZ);
    recvGroup.add(lowerRecv);
    lowerRecvGeo.dispose();

    const upperRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, 0.082 * S, 0.115 * S, 0.014 * S, 2, 2.55));
    const upperRear = makeMesh('weapon_upper_receiver_rear', upperRearGeo, matBody);
    upperRear.position.set(0, 0.128 * S, 0.012 * S);
    recvGroup.add(upperRear);
    upperRearGeo.dispose();

    const upperFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, 0.086 * S, 0.105 * S, 0.014 * S, 2, 2.55));
    const upperFront = makeMesh('weapon_upper_receiver_front', upperFrontGeo, matBody);
    upperFront.position.set(0, 0.128 * S, 0.232 * S);
    recvGroup.add(upperFront);
    upperFrontGeo.dispose();

    for (const sx of [-1, 1]) {
        const panelGeo = makeRecessedPanel(0.016 * S, 0.056 * S, 0.095 * S, 0.008 * S, 0.007 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const sidePanel = makeMesh(`weapon_side_bay_${sx > 0 ? 'l' : 'r'}`, panelGeo, matBody);
        sidePanel.position.set(sx * (L.receiverW * 0.48), 0.082 * S, 0.045 * S);
        recvGroup.add(sidePanel);
        panelGeo.dispose();
    }

    // Top Picatinny Rail Spine & Machined Cross-Lugs (Top-Down Detail)
    const railSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.305 * S, 0.004 * S, 2, 2.6));
    const railSpine = makeMesh('weapon_top_rail_spine', railSpineGeo, matFrame);
    railSpine.position.set(0, L.railTopY - 0.004 * S, 0.122 * S);
    recvGroup.add(railSpine);
    railSpineGeo.dispose();

    const lugGeo = makeRoundedBox(0.042 * S, 0.010 * S, 0.016 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const lug = makeMesh(`weapon_rail_lug_${i}`, lugGeo, matSteel);
        lug.position.set(0, L.railTopY + 0.003 * S, -0.012 * S + i * 0.052 * S);
        recvGroup.add(lug);
    }
    lugGeo.dispose();

    // Bio-Viral Containment Glass & Protective Cage Bars
    const glassGeo = makeLatheProfile([
        [0, -L.vialLen * 0.5], [L.rVial, -L.vialLen * 0.5],
        [L.rVial, L.vialLen * 0.5], [0, L.vialLen * 0.5]
    ], 18);
    const vialGlass = makeMesh('weapon_viral_chamber_glass', glassGeo, matGlass, false);
    vialGlass.rotation.x = Math.PI * 0.5;
    vialGlass.position.set(0, L.vialY, L.vialZ);
    recvGroup.add(vialGlass);
    glassGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const bx = Math.cos(ang) * (L.rVial + 0.009 * S);
        const by = L.vialY + Math.sin(ang) * (L.rVial + 0.009 * S);
        makeStrutBetween(
            `weapon_vial_cage_bar_${i}`,
            [bx, by, L.vialZ - L.vialLen * 0.52],
            [bx, by, L.vialZ + L.vialLen * 0.52],
            0.0055 * S, matTrim, { embed: 0.012 * S, radialSeg: 8, parent: recvGroup }
        );
    }

    // Core Pivot (Spinning Bio-Viral Helix/Crystal Core)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.vialY, L.vialZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fluidGeo = makeLatheProfile([
        [0, -L.vialLen * 0.42], [L.rVial * 0.68, -L.vialLen * 0.40],
        [L.rVial * 0.56, 0], [L.rVial * 0.68, L.vialLen * 0.40], [0, L.vialLen * 0.42]
    ], 14);
    const fluidMesh = makeMesh('weapon_viral_fluid_core', fluidGeo, matCore, false);
    fluidMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(fluidMesh);
    fluidGeo.dispose();

    const sporeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    for (let i = 0; i < 3; i++) {
        const ang = i * (Math.PI * 2 / 3);
        const spore = makeMesh(`weapon_viral_spore_${i}`, sporeGeo, matCore, false);
        spore.position.set(Math.cos(ang) * 0.012 * S, Math.sin(ang) * 0.012 * S, (-0.032 + i * 0.032) * S);
        corePivot.add(spore);
    }
    sporeGeo.dispose();

    // Detachable Bio-Hazard Magazine
    const magGroup = markNamedPart(makeGroup('weapon_magazine'));
    const magGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.034 * S, 0.055 * S], [0.036 * S, 0.055 * S],
        [0.044 * S, -0.075 * S], [-0.024 * S, -0.075 * S]
    ], 0.050 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const magBody = makeMesh('weapon_mag_body', magGeo, matFrame);
    magGroup.add(magBody);
    magGeo.dispose();

    const magBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.078 * S, 0.006 * S, 2, 2.5));
    const magBase = makeMesh('weapon_mag_floorplate', magBaseGeo, matTrim);
    magBase.position.set(0, -0.078 * S, 0.010 * S);
    magGroup.add(magBase);
    magBaseGeo.dispose();

    for (const sx of [-1, 1]) {
        const magStripGeo = makeRoundedBox(0.006 * S, 0.072 * S, 0.016 * S, 0.002 * S, 1, 2.4);
        const magStrip = makeMesh(`weapon_mag_gauge_${sx > 0 ? 'l' : 'r'}`, magStripGeo, matCore, false);
        magStrip.position.set(sx * 0.026 * S, -0.010 * S, 0.008 * S);
        magGroup.add(magStrip);
        magStripGeo.dispose();
    }
    magGroup.position.set(0, 0.010 * S, 0.168 * S);
    recvGroup.add(magGroup);

    // 512px Bio-Telemetry Screen Decal on Receiver Side
    const telemetryMat = makeCanvasDecal('mat_vs_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1514';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('BIO-X9', 28, 86, w - 56);
        ctx2d.fillStyle = '#E6F5F0';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('TOX 98%  RDY', 28, 142, w - 56);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let i = 0; i <= 14; i++) {
            const px = 28 + (i / 14) * (w - 56);
            const py = 204 + Math.sin(i * 1.1) * 20;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.1
    });
    mountSurfaceDecal('weapon_telemetry_screen', upperRear, telemetryMat, [0.082 * S, 0.044 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: recvGroup
    });
    animGroup.add(recvGroup);

    // 4. Forward Handguard Shroud & Bio-Coolant Conduits (Static, clears muzzle)
    const hgGroup = markNamedPart(makeGroup('weapon_handguard_assembly'));
    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.078 * S, L.handguardLen, 0.014 * S, 2, 2.5));
    const hgMesh = makeMesh('weapon_handguard_shroud', hgGeo, matBody);
    hgMesh.position.set(0, L.handguardY, L.handguardZ);
    hgGroup.add(hgMesh);
    hgGeo.dispose();

    const foregripGeo = makeRoundedBox(0.054 * S, 0.028 * S, 0.115 * S, 0.010 * S, 2, 2.4);
    const foregrip = makeMesh('weapon_foregrip_pad', foregripGeo, matRubber);
    foregrip.position.set(0, L.handguardY - 0.040 * S, L.handguardZ + 0.010 * S);
    hgGroup.add(foregrip);
    foregripGeo.dispose();

    for (const sx of [-1, 1]) {
        const tubeGeo = makeTaperedTube([
            [sx * 0.036 * S, L.vialY - 0.012 * S, L.vialZ + L.vialLen * 0.44],
            [sx * 0.048 * S, L.handguardY + 0.004 * S, L.slideOriginZ + 0.035 * S],
            [sx * 0.044 * S, L.handguardY + 0.006 * S, L.slideOriginZ + L.handguardLen * 0.78]
        ], [0.0075 * S, 0.0085 * S, 0.007 * S], 12, 8);
        const conduit = makeMesh(`weapon_bio_conduit_${sx > 0 ? 'l' : 'r'}`, tubeGeo, matCore, false);
        hgGroup.add(conduit);
        tubeGeo.dispose();
    }
    animGroup.add(hgGroup);

    // 5. Recoil Slide Pivot (Prismatic -Z Recoil), Heavy Barrel & Slotted Muzzle Brake
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.slideOriginZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const boltCarrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.046 * S, 0.095 * S, 0.009 * S, 2, 2.5));
    const boltCarrier = makeMesh('weapon_bolt_carrier', boltCarrierGeo, matSteel);
    boltCarrier.position.set(0, 0.006 * S, -0.022 * S);
    recoilPivot.add(boltCarrier);
    boltCarrierGeo.dispose();

    const chargeGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.030 * S],
        [0.015 * S, 0.036 * S], [0.015 * S, 0.052 * S], [0, 0.054 * S]
    ], 12);
    const chargeHandle = makeMesh('weapon_charging_handle', chargeGeo, matTrim);
    chargeHandle.rotation.z = -Math.PI * 0.5;
    chargeHandle.position.set(0.026 * S, 0.010 * S, -0.030 * S);
    recoilPivot.add(chargeHandle);
    chargeGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, -0.030 * S], [L.rBarrel * 1.38, -0.030 * S], [L.rBarrel * 1.38, L.barrelLen * 0.42],
        [L.rBarrel * 1.15, L.barrelLen * 0.48], [L.rBarrel * 1.15, L.barrelLen * 0.88],
        [L.rBarrel * 1.32, L.barrelLen * 0.92], [L.rBarrel * 1.05, L.barrelLen], [0, L.barrelLen]
    ], 16);
    const barrelMesh = makeMesh('weapon_heavy_barrel', barrelGeo, matSteel);
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Chunky Slotted Muzzle Brake (Zero +Z bore obstruction)
    const brakeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.030 * S, -0.024 * S], [0.030 * S, -0.024 * S], [0.036 * S, 0],
        [0.030 * S, 0.024 * S], [-0.030 * S, 0.024 * S], [-0.036 * S, 0]
    ], L.brakeLen, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const muzzleBrake = makeMesh('weapon_muzzle_brake', brakeGeo, matFrame);
    muzzleBrake.position.set(0, 0, L.barrelLen + L.brakeLen * 0.46);
    recoilPivot.add(muzzleBrake);
    brakeGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRoundedBox(0.007 * S, 0.018 * S, L.brakeLen * 0.58, 0.002 * S, 1, 2.4);
        const vent = makeMesh(`weapon_muzzle_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matCore, false);
        vent.position.set(sx * 0.034 * S, 0, L.barrelLen + L.brakeLen * 0.48);
        recoilPivot.add(vent);
        ventGeo.dispose();
    }

    // 6. Structure Knob: Optic / Sight System
    const opticGroup = markNamedPart(makeGroup('weapon_optic_assembly'));
    if (scopeStyle === 'iron_rail') {
        const rearSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, 0], [0.022 * S, 0], [0.018 * S, 0.042 * S], [-0.018 * S, 0.042 * S]
        ], 0.032 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }));
        const rearSight = makeMesh('weapon_iron_sight_rear', rearSightGeo, matFrame);
        rearSight.position.set(0, L.railTopY + 0.004 * S, 0.005 * S);
        opticGroup.add(rearSight);
        rearSightGeo.dispose();

        const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, 0], [0.018 * S, 0], [0.012 * S, 0.040 * S], [-0.012 * S, 0.040 * S]
        ], 0.028 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }));
        const frontSight = makeMesh('weapon_iron_sight_front', frontSightGeo, matTrim);
        frontSight.position.set(0, L.railTopY + 0.004 * S, 0.245 * S);
        opticGroup.add(frontSight);
        frontSightGeo.dispose();

        const sightDotGeo = makeRoundedBox(0.008 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.4);
        const sightDot = makeMesh('weapon_iron_sight_pip', sightDotGeo, matCore, false);
        sightDot.position.set(0, L.railTopY + 0.032 * S, 0.245 * S);
        opticGroup.add(sightDot);
        sightDotGeo.dispose();
    } else {
        for (const [idx, rz] of [L.scopeZ - 0.068 * S, L.scopeZ + 0.068 * S].entries()) {
            const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.026 * S, 0.006 * S, 2, 2.5));
            const mountRing = makeMesh(`weapon_scope_mount_${idx}`, mountGeo, matFrame);
            mountRing.position.set(0, L.railTopY + 0.026 * S, rz);
            opticGroup.add(mountRing);
            mountGeo.dispose();
        }

        const scopeGeo = makeLatheProfile([
            [0, -0.145 * S], [L.rScope * 1.18, -0.145 * S], [L.rScope * 1.18, -0.092 * S],
            [L.rScope * 0.88, -0.072 * S], [L.rScope * 0.88, 0.076 * S],
            [L.rScope * 1.48, 0.118 * S], [L.rScope * 1.48, 0.175 * S], [0, 0.175 * S]
        ], 18);
        const scopeTube = makeMesh('weapon_bio_scope_tube', scopeGeo, matBody);
        scopeTube.rotation.x = Math.PI * 0.5;
        scopeTube.position.set(0, L.scopeY, L.scopeZ);
        opticGroup.add(scopeTube);
        scopeGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, 0], [L.rScope * 1.24, 0], [L.rScope * 1.24, 0.010 * S], [0, 0.014 * S]
        ], 16);
        const lensMesh = makeMesh('weapon_scope_objective_lens', lensGeo, matCore, false);
        lensMesh.rotation.x = Math.PI * 0.5;
        lensMesh.position.set(0, L.scopeY, L.scopeZ + 0.170 * S);
        opticGroup.add(lensMesh);
        lensGeo.dispose();

        const turretGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.016 * S, 0.024 * S], [0.013 * S, 0.028 * S], [0, 0.028 * S]
        ], 12);
        const topTurret = makeMesh('weapon_scope_elev_turret', turretGeo, matTrim);
        topTurret.position.set(0, L.scopeY + L.rScope * 0.80, L.scopeZ);
        opticGroup.add(topTurret);

        const sideTurret = makeMesh('weapon_scope_wind_turret', turretGeo, matTrim);
        sideTurret.rotation.z = -Math.PI * 0.5;
        sideTurret.position.set(L.rScope * 0.80, L.scopeY, L.scopeZ);
        opticGroup.add(sideTurret);
        turretGeo.dispose();

        if (scopeStyle === 'dual_thermal') {
            const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.125 * S, 0.009 * S, 2, 2.5));
            const thermalPod = makeMesh('weapon_thermal_pod', podGeo, matFrame);
            thermalPod.position.set(0.048 * S, L.scopeY + 0.022 * S, L.scopeZ + 0.032 * S);
            thermalPod.rotation.z = -0.35;
            opticGroup.add(thermalPod);
            podGeo.dispose();

            const podLensGeo = makeLatheProfile([
                [0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0, 0.012 * S]
            ], 12);
            const podLens = makeMesh('weapon_thermal_lens', podLensGeo, matCore, false);
            podLens.rotation.x = Math.PI * 0.5;
            podLens.position.set(0.048 * S, L.scopeY + 0.022 * S, L.scopeZ + 0.094 * S);
            opticGroup.add(podLens);
            podLensGeo.dispose();
        }
    }
    animGroup.add(opticGroup);

    // 7. Structure Knob: Tactical Bipod
    if (hasBipod) {
        const bipodGroup = markNamedPart(makeGroup('weapon_bipod_assembly'));
        const bpZ = L.slideOriginZ + L.handguardLen - 0.028 * S;
        const bpY = L.handguardY - 0.042 * S;
        const bpBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.046 * S, 0.007 * S, 2, 2.5));
        const bpBlock = makeMesh('weapon_bipod_mount', bpBlockGeo, matFrame);
        bpBlock.position.set(0, bpY, bpZ);
        bipodGroup.add(bpBlock);
        bpBlockGeo.dispose();

        for (const sx of [-1, 1]) {
            const footPos = [sx * 0.095 * S, bpY - 0.145 * S, bpZ + 0.055 * S];
            makeStrutBetween(
                `weapon_bipod_leg_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.022 * S, bpY - 0.006 * S, bpZ],
                footPos,
                [0.010 * S, 0.008 * S], matSteel, { embed: 0.012 * S, radialSeg: 10, parent: bipodGroup }
            );
            const footGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.036 * S, 0.006 * S, 2, 2.4);
            const foot = makeMesh(`weapon_bipod_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matRubber);
            foot.position.set(footPos[0], footPos[1], footPos[2]);
            bipodGroup.add(foot);
            footGeo.dispose();
        }
        animGroup.add(bipodGroup);
    }

    // 8. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.handguardY - 0.042 * S, L.handguardZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.018 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.008 * S, L.receiverZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([stockGroup, recvGroup, hgGroup, recoilPivot], {
        name: 'col_rifle_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(gripGroup, {
        name: 'col_rifle_grip', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
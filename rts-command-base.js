// Asset: rts_command_base | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical Vinyl-Diorama RTS Command Base with 360-deg Defense Turret, Recessed Blast Hangar & Asymmetric Drone/Radar Annexes.
export const meta = {
    id: 'rts_command_base',
    name: 'RTS Command Base',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'turret_aim', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['rts', 'command_base', 'bunker', 'scifi', 'military', 'turret', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_steel', options: ['vanguard_steel', 'desert_corps', 'obsidian_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        commandTiers: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasSideAnnex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard HQ',
            values: { colorway: 'vanguard_steel', accentColor: '', footprintWidth: 5.2, commandTiers: 2, hasSideAnnex: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Outpost',
            values: { colorway: 'desert_corps', accentColor: '', footprintWidth: 4.4, commandTiers: 1, hasSideAnnex: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Citadel Command',
            values: { colorway: 'vanguard_steel', accentColor: '#00E5FF', footprintWidth: 6.0, commandTiers: 3, hasSideAnnex: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Blackout',
            values: { colorway: 'obsidian_ops', accentColor: '#FF9E2C', footprintWidth: 5.2, commandTiers: 2, hasSideAnnex: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Core Bastion',
            values: { colorway: 'desert_corps', accentColor: '#00E5FF', footprintWidth: 5.6, commandTiers: 2, hasSideAnnex: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_resource_refinery', 'rts_defense_turret', 'rts_barracks_module', 'rts_radar_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_steel', 'desert_corps', 'obsidian_ops'], 'vanguard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.4, 6.0, 5.2);
    const commandTiers = clampInt(options.commandTiers, 1, 3, 2);
    const hasSideAnnex = options.hasSideAnnex !== undefined ? Boolean(options.hasSideAnnex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, commandTiers, hasSideAnnex, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_steel: {
            hull: '#B8C4D0',
            trim: '#3A414A',
            faction: '#2F6FD6',
            concrete: '#6F7782',
            hardware: '#8B98A6',
            glow: '#00E5FF'
        },
        desert_corps: {
            hull: '#D8C39E',
            trim: '#4A433B',
            faction: '#C96A2B',
            concrete: '#8A8175',
            hardware: '#968B7D',
            glow: '#FF9E2C'
        },
        obsidian_ops: {
            hull: '#4B5360',
            trim: '#262B33',
            faction: '#C93B4B',
            concrete: '#454C56',
            hardware: '#7A8594',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        commandTiers,
        hasSideAnnex,
        plinthW: (footprintWidth + (hasSideAnnex ? 2.9 : 1.0)) * S,
        plinthH: 0.28 * S,
        plinthD: 4.8 * S,
        wallW: footprintWidth * S,
        wallH: 1.75 * S,
        wallD: 3.8 * S,
        bridgeW: footprintWidth * 0.62 * S,
        bridgeH: (0.72 + commandTiers * 0.34) * S,
        bridgeD: 2.35 * S,
        bayW: 1.64 * S,
        bayH: 1.32 * S,
        bayD: 0.34 * S,
        rPad: 0.68 * S,
        rTurretRing: 0.56 * S,
        rBarrel: 0.062 * S,
        barrelLen: 1.08 * S,
        recoilStroke: 0.16 * S,
        rRadarDish: 0.44 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matConcrete = makeMat('mat_rts_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
    });
    const matHull = makeMat('mat_rts_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.54, metalness: 0.16, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_rts_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.72
    });
    const matFaction = makeMat('mat_rts_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.46, metalness: 0.10
    });
    const matHardware = makeMat('mat_rts_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_rts_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_rts_glass', 'glass_clear', {
        color: '#7EC8E8', roughness: 0.12, metalness: 0.22, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_rts_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const hqSignMat = makeCanvasDecal('mat_rts_hq_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.faction;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.faction;
        ctx2d.fillRect(36, 36, w - 72, 42);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 108px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HQ-01', w * 0.5, h * 0.56, w - 96);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(96, h - 76, w - 192, 16);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.18 });

    const padDecalMat = makeCanvasDecal('mat_rts_helipad_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = '#2E333B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 26;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([28, 22]);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 210px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('H', cx, cy + 10, w * 0.52);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.62, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rts_concrete) matByName.mat_rts_concrete.color.set(p.concrete);
        if (matByName.mat_rts_hull) matByName.mat_rts_hull.color.set(p.hull);
        if (matByName.mat_rts_trim) matByName.mat_rts_trim.color.set(p.trim);
        if (matByName.mat_rts_faction) matByName.mat_rts_faction.color.set(p.faction);
        if (matByName.mat_rts_hardware) matByName.mat_rts_hardware.color.set(p.hardware);
        if (matByName.mat_rts_glow) {
            matByName.mat_rts_glow.color.set(g);
            setDayEmissive(matByName.mat_rts_glow, g, 0.30);
            setNightEmissive(matByName.mat_rts_glow, g, 1.55);
        }
    });

    // 1. Stepped Armored Foundation Plinth
    const plinth = markNamedPart(makeMesh(
        'base_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, smooth, 0.96),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronCurb = makeMesh(
        'base_plinth_curb',
        makeRoundedBox(L.plinthW - 0.16 * S, 0.07 * S, L.plinthD - 0.16 * S, 0.03 * S, 2, 2.5),
        matTrim
    );
    apronCurb.position.set(0, L.plinthH + 0.025 * S, 0);
    animGroup.add(apronCurb);

    // 2. Primary Armored Bunker Hull (Tier 1)
    const wallBaseY = L.plinthH + 0.03 * S;
    const bunkerHull = markNamedPart(makeMesh(
        'bunker_main_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.12 * S, 2, smooth, 0.92)),
        matHull
    ));
    bunkerHull.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(bunkerHull);

    const bunkerSkirt = makeMesh(
        'bunker_armor_skirt',
        makeRoundedBox(L.wallW + 0.16 * S, 0.36 * S, L.wallD + 0.16 * S, 0.06 * S, 2, 2.5, 0.96),
        matTrim
    );
    bunkerSkirt.position.set(0, wallBaseY + 0.17 * S, 0);
    animGroup.add(bunkerSkirt);

    const bunkerTopY = wallBaseY + L.wallH;
    const bunkerRoofDeck = makeMesh(
        'bunker_roof_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.90, 0.16 * S, L.wallD * 0.90, 0.05 * S, 2, 2.5)),
        matTrim
    );
    bunkerRoofDeck.position.set(0, bunkerTopY + 0.05 * S, 0);
    animGroup.add(bunkerRoofDeck);

    // Corner Reinforced Buttresses (4x beveled sloped fins)
    const buttressPts = [[-0.24 * S, 0], [0.24 * S, 0], [0.16 * S, L.wallH * 0.88], [-0.24 * S, L.wallH * 0.88]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.28 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S }));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const butt = makeMesh(`bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matFaction);
            butt.position.set(sx * (L.wallW * 0.47), wallBaseY - 0.01 * S, sz * (L.wallD * 0.44));
            butt.rotation.y = sx > 0 ? 0 : Math.PI;
            animGroup.add(butt);
        }
    }
    buttressGeo.dispose();

    // 3. Front Recessed Armored Blast Hangar (+Z face, proud of tapered wall)
    const bayFrame = markNamedPart(makeMesh(
        'front_hangar_bay',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.16 * S, 0.20 * S, 0.025 * S),
        matTrim
    ));
    bayFrame.position.set(0, wallBaseY + L.bayH * 0.5, L.wallD * 0.5 + 0.10 * S);
    animGroup.add(bayFrame);

    const blastDoorLeft = makeMesh('blast_door_leaf_l', makeRoundedBox(L.bayW * 0.36, L.bayH - 0.32 * S, 0.08 * S, 0.02 * S, 1, 2.5), matHardware);
    blastDoorLeft.position.set(L.bayW * 0.19, wallBaseY + L.bayH * 0.5, L.wallD * 0.5 + 0.12 * S);
    const blastDoorRight = makeMesh('blast_door_leaf_r', makeRoundedBox(L.bayW * 0.36, L.bayH - 0.32 * S, 0.08 * S, 0.02 * S, 1, 2.5), matHardware);
    blastDoorRight.position.set(-L.bayW * 0.19, wallBaseY + L.bayH * 0.5, L.wallD * 0.5 + 0.12 * S);
    animGroup.add(blastDoorLeft, blastDoorRight);

    const bayLintel = makeMesh(
        'front_bay_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.34 * S, 0.34 * S, 0.48 * S, 0.04 * S, 2, 2.5)),
        matHull
    );
    bayLintel.position.set(0, wallBaseY + L.bayH + 0.14 * S, L.wallD * 0.5 + 0.14 * S);
    animGroup.add(bayLintel);

    mountSurfaceDecal('hq_lintel_sign', bayLintel, hqSignMat, [0.76 * S, 0.28 * S], {
        face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    const rampMesh = makeMesh('front_entry_ramp', makeRoundedBox(L.bayW - 0.10 * S, 0.10 * S, 0.48 * S, 0.02 * S, 1, 2.5), matConcrete);
    rampMesh.position.set(0, L.plinthH + 0.04 * S, L.wallD * 0.5 + 0.34 * S);
    rampMesh.rotation.x = 0.14;
    animGroup.add(rampMesh);

    const bollardGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.32 * S], [0.075 * S, 0.38 * S], [0, 0.38 * S]], 10);
    const beaconGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.08 * S], [0.03 * S, 0.11 * S], [0, 0.11 * S]], 10);
    for (const sx of [-1, 1]) {
        const bx = sx * (L.bayW * 0.5 + 0.24 * S);
        const bz = L.wallD * 0.5 + 0.32 * S;
        const bol = makeMesh(`entry_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matBrass);
        bol.position.set(bx, L.plinthH + 0.03 * S, bz);
        const bcn = makeMesh(`entry_beacon_${sx > 0 ? 'l' : 'r'}`, beaconGeo, matGlow, false);
        bcn.position.set(bx, L.plinthH + 0.40 * S, bz);
        animGroup.add(bol, bcn);
    }
    bollardGeo.dispose();
    beaconGeo.dispose();

    // 4. Rear Cooling Vents & Reactor Fuel Cells (-Z back_34 richness)
    const ventBay = makeMesh(
        'rear_cooling_bay',
        makeRecessedPanel(L.wallW * 0.56, 0.96 * S, 0.26 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }),
        matTrim
    );
    ventBay.position.set(0, wallBaseY + 0.96 * S, -(L.wallD * 0.5 + 0.06 * S));
    animGroup.add(ventBay);

    const finGeo = makeRoundedBox(L.wallW * 0.48, 0.08 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`rear_radiator_fin_${i + 1}`, finGeo, matHardware);
        fin.position.set(0, wallBaseY + 0.66 * S + i * 0.20 * S, -(L.wallD * 0.5 + 0.08 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.08 * S], [0.24 * S, 0.92 * S],
        [0.18 * S, 1.04 * S], [0.12 * S, 1.08 * S], [0, 1.08 * S]
    ], 14);
    const coreRingGeo = makeLatheProfile([
        [0, 0], [0.255 * S, 0], [0.255 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const tx = sx * (L.wallW * 0.34);
        const tz = -(L.wallD * 0.5 + 0.24 * S);
        const tank = makeMesh(`rear_reactor_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matHardware);
        tank.position.set(tx, L.plinthH + 0.03 * S, tz);
        const ring = makeMesh(`rear_reactor_glow_${sx > 0 ? 'l' : 'r'}`, coreRingGeo, matGlow, false);
        ring.position.set(tx, L.plinthH + 0.56 * S, tz);
        animGroup.add(tank, ring);
        makeStrutBetween(`rear_tank_pipe_${sx > 0 ? 'l' : 'r'}`, [tx, L.plinthH + 0.92 * S, tz], [tx, L.plinthH + 0.92 * S, -L.wallD * 0.44], 0.055 * S, matTrim, { parent: animGroup, embed: 0.04 * S });
    }
    tankGeo.dispose();
    coreRingGeo.dispose();

    // 5. Tier 2 Command Bridge Superstructure
    const bridgeBaseY = bunkerTopY + 0.10 * S;
    const bridgeHull = markNamedPart(makeMesh(
        'command_bridge_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.10 * S, 2, smooth, 0.88)),
        matHull
    ));
    bridgeHull.position.set(0, bridgeBaseY + L.bridgeH * 0.5, -0.08 * S);
    animGroup.add(bridgeHull);

    const bridgeTrimBand = makeMesh(
        'command_bridge_collar',
        makeRoundedBox(L.bridgeW + 0.12 * S, 0.20 * S, L.bridgeD + 0.12 * S, 0.04 * S, 2, 2.5),
        matFaction
    );
    bridgeTrimBand.position.set(0, bridgeBaseY + 0.10 * S, -0.08 * S);
    animGroup.add(bridgeTrimBand);

    // Bridge Armored Observation Visor (+Z front & side viewports)
    const visorY = bridgeBaseY + L.bridgeH * 0.62;
    const bridgeVisorFrame = markNamedPart(makeMesh(
        'bridge_visor_frame',
        makeRecessedPanel(L.bridgeW * 0.72, 0.44 * S, 0.22 * S, 0.07 * S, 0.12 * S, 0.02 * S),
        matTrim
    ));
    bridgeVisorFrame.position.set(0, visorY, -0.08 * S + L.bridgeD * 0.46 + 0.06 * S);
    const bridgeVisorGlass = makeMesh(
        'bridge_visor_glass',
        makeRoundedBox(L.bridgeW * 0.58, 0.28 * S, 0.06 * S, 0.015 * S, 1, 2.5),
        matGlass, false
    );
    bridgeVisorGlass.position.set(0, visorY, -0.08 * S + L.bridgeD * 0.46 + 0.10 * S);
    const bridgeHudStrip = makeMesh(
        'bridge_hud_strip',
        makeRoundedBox(L.bridgeW * 0.52, 0.09 * S, 0.04 * S, 0.01 * S, 1, 2.5),
        matGlow, false
    );
    bridgeHudStrip.position.set(0, visorY - 0.04 * S, -0.08 * S + L.bridgeD * 0.46 + 0.05 * S);
    animGroup.add(bridgeVisorFrame, bridgeVisorGlass, bridgeHudStrip);

    // Bridge Roof Deck & Crown Ring
    const bridgeTopY = bridgeBaseY + L.bridgeH;
    const crownCap = makeMesh(
        'bridge_roof_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.86, 0.14 * S, L.bridgeD * 0.86, 0.04 * S, 2, 2.5)),
        matTrim
    );
    crownCap.position.set(0, bridgeTopY + 0.04 * S, -0.08 * S);
    animGroup.add(crownCap);

    // 6. Roof 360-deg Point-Defense Turret (rotary_mechanism primary rig — highest point, zero sweep clip)
    const turretCenterZ = -0.08 * S;
    const turretPedestalY = bridgeTopY + 0.10 * S;
    const slewRing = makeMesh(
        'turret_slew_ring',
        makeLatheProfile([
            [0, 0], [L.rTurretRing, 0], [L.rTurretRing, 0.10 * S],
            [L.rTurretRing * 0.86, 0.16 * S], [0, 0.16 * S]
        ], 18),
        matHardware
    );
    slewRing.position.set(0, turretPedestalY, turretCenterZ);
    animGroup.add(slewRing);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, turretPedestalY + 0.15 * S, turretCenterZ], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretHousing = markNamedPart(makeMesh(
        'turret_armored_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.48 * S, 1.06 * S, 0.08 * S, 2, smooth, 0.86)),
        matHull
    ));
    turretHousing.position.set(0, 0.24 * S, -0.06 * S);
    turretYawPivot.add(turretHousing);

    const turretCheekGeo = makeRoundedBox(0.14 * S, 0.36 * S, 0.82 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`turret_cheek_${sx > 0 ? 'l' : 'r'}`, turretCheekGeo, matFaction);
        cheek.position.set(sx * 0.48 * S, 0.22 * S, -0.04 * S);
        turretYawPivot.add(cheek);
    }
    turretCheekGeo.dispose();

    const turretOptic = makeMesh('turret_sensor_optic', makeRoundedBox(0.24 * S, 0.12 * S, 0.16 * S, 0.02 * S, 1, 2.5), matGlow, false);
    turretOptic.position.set(0, 0.50 * S, 0.22 * S);
    turretYawPivot.add(turretOptic);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, 0.26 * S, 0.38 * S], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const mantlet = makeMesh('turret_gun_mantlet', makeRoundedBox(0.56 * S, 0.28 * S, 0.30 * S, 0.04 * S, 2, 2.5), matTrim);
    mantlet.position.set(0, 0, 0.04 * S);
    barrelPitchPivot.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.16 * S], {
        role: 'gun_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.35, 0], [L.rBarrel * 1.35, 0.24 * S],
        [L.rBarrel, 0.28 * S], [L.rBarrel * 0.92, L.barrelLen - 0.16 * S],
        [L.rBarrel * 1.28, L.barrelLen - 0.14 * S], [L.rBarrel * 1.28, L.barrelLen],
        [0, L.barrelLen]
    ], 12);
    for (const sx of [-1, 1]) {
        const bMesh = makeMesh(`turret_barrel_${sx > 0 ? 'l' : 'r'}`, barrelGeo, matHardware);
        bMesh.rotation.x = Math.PI * 0.5;
        bMesh.position.set(sx * 0.15 * S, 0, 0);
        recoilPivot.add(bMesh);
    }
    barrelGeo.dispose();

    const barrelClamp = makeMesh('turret_barrel_clamp', makeRoundedBox(0.46 * S, 0.16 * S, 0.12 * S, 0.025 * S, 1, 2.5), matBrass);
    barrelClamp.position.set(0, 0, 0.42 * S);
    recoilPivot.add(barrelClamp);

    // 7. Asymmetric Side Annexes (Drone Landing Pad on -X, Spinning Radar Comms Tower on +X)
    if (L.hasSideAnnex) {
        // Left (-X): Reinforced Drone Landing Pad (strictly clamped inside plinth)
        const padX = -(L.wallW * 0.5 + 0.58 * S);
        const padZ = 0.25 * S;
        const padDeck = markNamedPart(makeMesh(
            'drone_landing_pad',
            makeLatheProfile([
                [0, 0], [L.rPad * 1.06, 0], [L.rPad, 0.14 * S],
                [L.rPad, 0.22 * S], [0, 0.22 * S]
            ], 16),
            matTrim
        ));
        padDeck.position.set(padX, L.plinthH + 0.03 * S, padZ);
        animGroup.add(padDeck);

        mountSurfaceDecal('drone_pad_markings', padDeck, padDecalMat, [L.rPad * 1.72, L.rPad * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.010 * S, parent: animGroup
        });

        const padLightGeo = makeLatheProfile([[0, 0], [0.05 * S, 0], [0.05 * S, 0.06 * S], [0, 0.08 * S]], 8);
        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
            const lx = padX + Math.cos(ang) * (L.rPad * 0.92);
            const lz = padZ + Math.sin(ang) * (L.rPad * 0.92);
            const pl = makeMesh(`pad_beacon_${k + 1}`, padLightGeo, matGlow, false);
            pl.position.set(lx, L.plinthH + 0.24 * S, lz);
            animGroup.add(pl);
        }
        padLightGeo.dispose();

        makeStrutBetween('pad_power_conduit', [padX + L.rPad * 0.72, L.plinthH + 0.14 * S, padZ], [-L.wallW * 0.45, L.plinthH + 0.26 * S, padZ], 0.06 * S, matBrass, { parent: animGroup, embed: 0.04 * S });

        // Right (+X): Comms & Spinning Radar Annex (strictly below turret sweep & outside horizontal sweep)
        const annexX = L.wallW * 0.5 + 0.42 * S;
        const annexZ = -0.35 * S;
        const annexH = 1.48 * S;
        const commsAnnex = markNamedPart(makeMesh(
            'comms_radar_annex',
            bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, annexH, 1.64 * S, 0.08 * S, 2, smooth, 0.92)),
            matHull
        ));
        commsAnnex.position.set(annexX, wallBaseY + annexH * 0.5, annexZ);
        animGroup.add(commsAnnex);

        const commsCap = makeMesh('comms_annex_cap', makeRoundedBox(0.84 * S, 0.14 * S, 1.48 * S, 0.03 * S, 1, 2.5), matFaction);
        commsCap.position.set(annexX, wallBaseY + annexH + 0.05 * S, annexZ);
        animGroup.add(commsCap);

        const mastBaseY = wallBaseY + annexH + 0.10 * S;
        const mastCol = makeMesh('radar_mast_pedestal', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.12 * S, 0.34 * S], [0, 0.34 * S]], 12), matTrim);
        mastCol.position.set(annexX, mastBaseY, annexZ);
        animGroup.add(mastCol);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [annexX, mastBaseY + 0.34 * S, annexZ], {
            role: 'radar_scanner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        }));

        const radarHub = makeMesh('radar_rotor_hub', makeRoundedBox(0.22 * S, 0.18 * S, 0.24 * S, 0.03 * S, 1, 2.5), matHardware);
        radarHub.position.set(0, 0.09 * S, 0);
        rotorPivot.add(radarHub);

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rRadarDish * 0.32, 0.02 * S], [L.rRadarDish * 0.72, 0.09 * S],
            [L.rRadarDish, 0.20 * S], [L.rRadarDish * 0.96, 0.23 * S],
            [L.rRadarDish * 0.66, 0.13 * S], [0, 0.06 * S]
        ], 16);
        const radarDish = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matHull));
        radarDish.position.set(0, 0.22 * S, 0.08 * S);
        radarDish.rotation.x = Math.PI * 0.36;
        rotorPivot.add(radarDish);

        const feedHorn = makeMesh('radar_feed_horn', makeLatheProfile([[0, 0], [0.03 * S, 0], [0.03 * S, 0.24 * S], [0.055 * S, 0.28 * S], [0, 0.30 * S]], 10), matGlow, false);
        feedHorn.position.set(0, 0.25 * S, 0.10 * S);
        feedHorn.rotation.x = Math.PI * 0.36;
        rotorPivot.add(feedHorn);
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.04 * S, L.wallD * 0.5 + 0.58 * S], [0, 0, 0], {
        accepts: ['character_npc', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, bridgeTopY + 0.12 * S, turretCenterZ - 0.72 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('port_a', animGroup, [L.wallW * 0.34, L.plinthH + 0.56 * S, -(L.wallD * 0.5 + 0.50 * S)], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [-L.wallW * 0.34, L.plinthH + 0.56 * S, -(L.wallD * 0.5 + 0.50 * S)], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider([plinth, bunkerHull], { name: 'col_rts_base_lower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bridgeHull, { name: 'col_rts_bridge', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_rts_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
// Asset: rts_war_factory | Pack: rts_base | OpenPoly3D V1.0 Recipe
// RTS armored vehicle assembly factory with sliding blast doors, control tower, radar, and gantry.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'rts_war_factory',
    name: 'RTS Armored War Factory',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'sliding_blast_doors', 'rotating_radar', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'war_factory', 'military', 'base', 'building', 'industrial', 'hangar', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_steel', options: ['allied_steel', 'crimson_forge', 'desert_command'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayWidth: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasGantryAndStacks: { type: 'boolean', group: 'structure', default: true },
        doorOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Steel Foundry',
            values: { colorway: 'allied_steel', accentColor: '', bayWidth: 5.4, hasGantryAndStacks: true, doorOpen: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Field Depot',
            values: { colorway: 'desert_command', accentColor: '', bayWidth: 4.8, hasGantryAndStacks: false, doorOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Siege Foundry',
            values: { colorway: 'crimson_forge', accentColor: '', bayWidth: 6.2, hasGantryAndStacks: true, doorOpen: 0.85, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Assembly',
            values: { colorway: 'allied_steel', accentColor: '#00E5FF', bayWidth: 5.6, hasGantryAndStacks: true, doorOpen: 0.7, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Bunker Bay',
            values: { colorway: 'crimson_forge', accentColor: '#FF9E2C', bayWidth: 5.8, hasGantryAndStacks: false, doorOpen: 0.5, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_power_plant', 'rts_ore_refinery', 'rts_heavy_battle_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_steel', 'crimson_forge', 'desert_command'], 'allied_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayWidth = clamp(options.bayWidth, 4.8, 6.2, 5.4);
    const hasGantryAndStacks = options.hasGantryAndStacks !== undefined ? Boolean(options.hasGantryAndStacks) : true;
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayWidth, hasGantryAndStacks, doorOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_steel: {
            armor: '#6C7D8E', roof: '#465463', trim: '#2E353E', steel: '#B8C4D0',
            concrete: '#828890', hazard: '#E5A82E', faction: '#2F6FD6', glow: '#00E5FF'
        },
        crimson_forge: {
            armor: '#5C585C', roof: '#3B373B', trim: '#27262A', steel: '#B4BCC4',
            concrete: '#77797F', hazard: '#D98B2B', faction: '#C93B4B', glow: '#FF9E2C'
        },
        desert_command: {
            armor: '#B69D78', roof: '#7D6A4E', trim: '#3D3832', steel: '#BFC4C8',
            concrete: '#998E7C', hazard: '#E09F2D', faction: '#3B8C5A', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (bayWidth + 1.55) * S,
        plinthH: 0.28 * S,
        plinthD: 6.45 * S,
        hullW: bayWidth * S,
        hullH: 2.85 * S,
        hullD: 4.55 * S,
        hullZ: -0.35 * S,
        bayOpenW: (bayWidth * 0.56) * S,
        bayOpenH: 2.02 * S,
        bayDepth: 0.72 * S,
        roofH: 0.52 * S,
        towerW: 1.58 * S,
        towerH: 1.68 * S,
        towerD: 1.72 * S,
        doorSlideMax: (bayWidth * 0.25) * S,
        rStack: 0.34 * S,
        rSilo: 0.44 * S,
        rDish: 0.56 * S,
        wallTaper: roleProfile.wallTaper || 0.94
    });

    const matConcrete = makeMat('mat_wf_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matArmor = makeMat('mat_wf_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.16, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matRoof = makeMat('mat_wf_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.52, metalness: 0.22, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_wf_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_wf_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_wf_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.46, metalness: 0.08
    });
    const matFaction = makeMat('mat_wf_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.48, metalness: 0.10
    });
    const matGlass = makeMat('mat_wf_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.22, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_wf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wf_armor) matByName.mat_wf_armor.color.set(p.armor);
        if (matByName.mat_wf_roof) matByName.mat_wf_roof.color.set(p.roof);
        if (matByName.mat_wf_trim) matByName.mat_wf_trim.color.set(p.trim);
        if (matByName.mat_wf_concrete) matByName.mat_wf_concrete.color.set(p.concrete);
        if (matByName.mat_wf_hazard) matByName.mat_wf_hazard.color.set(p.hazard);
        if (matByName.mat_wf_faction) matByName.mat_wf_faction.color.set(p.faction);
        if (matByName.mat_wf_glow) {
            matByName.mat_wf_glow.color.set(g);
            setDayEmissive(matByName.mat_wf_glow, g, 0.35);
            setNightEmissive(matByName.mat_wf_glow, g, 1.55);
        }
    });

    // 1. Foundation Plinth, Rollout Apron & Armored Ramp
    const plinth = markNamedPart(makeMesh(
        'factory_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronW = L.bayOpenW + 0.92 * S;
    const apronD = 1.95 * S;
    const apronZ = L.hullZ + L.hullD * 0.5 + apronD * 0.42;
    const rolloutApron = markNamedPart(makeMesh(
        'factory_rollout_pad',
        makeRoundedBox(apronW, 0.09 * S, apronD, 0.03 * S, 2, 2.5),
        matTrim
    ));
    rolloutApron.position.set(0, L.plinthH + 0.03 * S, apronZ);
    animGroup.add(rolloutApron);

    const railStripGeo = makeRoundedBox(0.18 * S, 0.04 * S, apronD - 0.24 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const trackRail = makeMesh(`rollout_track_${sx > 0 ? 'l' : 'r'}`, railStripGeo, matSteel);
        trackRail.position.set(sx * (L.bayOpenW * 0.28), L.plinthH + 0.082 * S, apronZ);
        animGroup.add(trackRail);
    }
    railStripGeo.dispose();

    const rampPts = [
        [0, 0],
        [0.62 * S, 0],
        [0.62 * S, 0.06 * S],
        [0.08 * S, 0.14 * S],
        [0, 0.14 * S]
    ];
    const rampGeo = makeBeveledExtrude(rampPts, L.bayOpenW * 0.92, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S });
    const exitRamp = makeMesh('factory_exit_ramp', rampGeo, matConcrete);
    exitRamp.position.set(0, L.plinthH - 0.02 * S, apronZ + apronD * 0.5 - 0.10 * S);
    animGroup.add(exitRamp);
    rampGeo.dispose();

    // 2. Main Armored Hangar Hull & Structural Buttresses
    const hullBaseY = L.plinthH - 0.02 * S;
    const mainHull = markNamedPart(makeMesh(
        'factory_main_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.10 * S, 2, 2.5, L.wallTaper)),
        matArmor
    ));
    mainHull.position.set(0, hullBaseY + L.hullH * 0.5, L.hullZ);
    animGroup.add(mainHull);

    const armorBelt = makeMesh(
        'factory_lower_skirt',
        makeRoundedBox(L.hullW + 0.14 * S, 0.54 * S, L.hullD + 0.14 * S, 0.06 * S, 2, 2.5),
        matTrim
    );
    armorBelt.position.set(0, hullBaseY + 0.27 * S, L.hullZ);
    animGroup.add(armorBelt);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.hullH + 0.06 * S, 0.48 * S, 0.06 * S, 2, 2.5, 0.84));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`hull_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            b.position.set(
                sx * (L.hullW * 0.48 + 0.04 * S),
                hullBaseY + L.hullH * 0.5,
                L.hullZ + sz * (L.hullD * 0.47 + 0.04 * S)
            );
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    const factionBand = makeMesh(
        'factory_faction_stripe',
        makeRoundedBox(L.hullW + 0.10 * S, 0.22 * S, L.hullD + 0.08 * S, 0.04 * S, 1, 2.5),
        matFaction
    );
    factionBand.position.set(0, hullBaseY + L.hullH - 0.34 * S, L.hullZ);
    animGroup.add(factionBand);

    // 3. Deep Recessed Vehicle Assembly Bay + Sliding Blast Doors
    const hullFrontZ = L.hullZ + L.hullD * 0.5;
    const bayShell = markNamedPart(makeMesh(
        'factory_vehicle_bay',
        makeRecessedPanel(L.bayOpenW + 0.56 * S, L.bayOpenH + 0.36 * S, L.bayDepth, 0.28 * S, L.bayDepth - 0.16 * S, 0.04 * S),
        matTrim
    ));
    bayShell.position.set(0, hullBaseY + (L.bayOpenH + 0.36 * S) * 0.5, hullFrontZ + L.bayDepth * 0.32);
    animGroup.add(bayShell);

    const bayLightStrip = makeMesh(
        'bay_interior_worklight',
        makeRoundedBox(L.bayOpenW * 0.78, 0.12 * S, 0.14 * S, 0.03 * S, 1, 2.5),
        matGlow,
        false
    );
    bayLightStrip.position.set(0, hullBaseY + L.bayOpenH - 0.10 * S, hullFrontZ + 0.08 * S);
    animGroup.add(bayLightStrip);

    const lintelBeam = markNamedPart(makeMesh(
        'bay_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayOpenW + 0.96 * S, 0.44 * S, 0.52 * S, 0.05 * S, 2, 2.5)),
        matRoof
    ));
    lintelBeam.position.set(0, hullBaseY + L.bayOpenH + 0.42 * S, hullFrontZ + 0.30 * S);
    animGroup.add(lintelBeam);

    const matLintelSign = makeCanvasDecal('mat_wf_lintel_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 6, 26);
            ctx2d.lineTo(i * 44 - 16, 26);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h - 26);
            ctx2d.lineTo(i * 44 + 22, h - 26);
            ctx2d.lineTo(i * 44 + 6, h);
            ctx2d.lineTo(i * 44 - 16, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WAR FACTORY // 01', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 512, height: 144, roughness: 0.40, metalness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72
    });
    mountSurfaceDecal('factory_lintel_sign', lintelBeam, matLintelSign, [L.bayOpenW * 0.86, 0.30 * S], {
        face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    const matDoorHazard = makeCanvasDecal('mat_wf_door_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -3; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 18, h);
            ctx2d.lineTo(i * 48 - 42, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 96, roughness: 0.45, metalness: 0.10 });

    const doorLeafW = L.bayOpenW * 0.49;
    const doorLeafH = L.bayOpenH - 0.08 * S;
    const doorZ = hullFrontZ + L.bayDepth * 0.32 + 0.16 * S;
    const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorLeafW, doorLeafH, 0.16 * S, 0.03 * S, 2, 2.5));
    const doorRibGeo = makeRoundedBox(doorLeafW * 0.78, 0.14 * S, 0.07 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const doorPivot = mountPivotAtLocal(
            `blast_door_${tag}_pivot`,
            animGroup,
            [sgn * (doorLeafW * 0.5 + 0.015 * S), hullBaseY + doorLeafH * 0.5 + 0.04 * S, doorZ],
            {
                role: 'blast_door_slide',
                kind: 'prismatic_slide',
                axes: ['x'],
                limitsMeters: { x: sgn > 0 ? [0, L.doorSlideMax] : [-L.doorSlideMax, 0] },
                defaultOpenRatio: doorOpen
            }
        );
        const doorOffset = makeOffsetGroup(doorPivot, `blast_door_${tag}_offset`, {
            rot: [0, 0, 0],
            pos: [sgn * doorOpen * L.doorSlideMax, 0, 0]
        });
        const leaf = markNamedPart(makeMesh(`blast_door_${tag}_leaf`, doorLeafGeo, matArmor));
        doorOffset.add(leaf);
        for (const ry of [-0.46 * S, 0.06 * S, 0.56 * S]) {
            const rib = makeMesh(`blast_door_${tag}_rib_${ry > 0 ? 't' : (ry < 0 ? 'b' : 'm')}`, doorRibGeo, matTrim);
            rib.position.set(0, ry, 0.08 * S);
            doorOffset.add(rib);
        }
        mountSurfaceDecal(`blast_door_${tag}_hazard`, leaf, matDoorHazard, [doorLeafW * 0.82, 0.24 * S], {
            face: '+z', offsetUV: [0, -doorLeafH * 0.36], surfaceOffset: 0.012 * S, parent: doorOffset
        });
    }
    doorLeafGeo.dispose();
    doorRibGeo.dispose();

    const bollardGeo = makeRoundedBox(0.24 * S, 0.62 * S, 0.24 * S, 0.04 * S, 1, 2.5);
    const bollardCapGeo = makeRoundedBox(0.26 * S, 0.14 * S, 0.26 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const bx = sx * Math.min(L.bayOpenW * 0.5 + 0.48 * S, L.plinthW * 0.5 - 0.24 * S);
        const bz = Math.min(apronZ + apronD * 0.32, L.plinthD * 0.5 - 0.24 * S);
        const bol = makeMesh(`bay_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matTrim);
        bol.position.set(bx, L.plinthH + 0.29 * S, bz);
        const cap = makeMesh(`bay_bollard_cap_${sx > 0 ? 'l' : 'r'}`, bollardCapGeo, matHazard);
        cap.position.set(bx, L.plinthH + 0.56 * S, bz);
        animGroup.add(bol, cap);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // 4. Sloped Industrial Armored Roof, Ribs & Vent Monitor
    const roofBaseY = hullBaseY + L.hullH - 0.04 * S;
    const roofDeck = markNamedPart(makeMesh(
        'factory_roof_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW + 0.26 * S, L.roofH, L.hullD + 0.22 * S, 0.09 * S, 2, 2.5, 0.88)),
        matRoof
    ));
    roofDeck.position.set(0, roofBaseY + L.roofH * 0.5, L.hullZ);
    animGroup.add(roofDeck);

    const roofRibGeo = makeRoundedBox(0.24 * S, 0.22 * S, L.hullD * 0.88, 0.04 * S, 1, 2.5);
    for (const [ri, rxFrac] of [[1, -0.34], [2, -0.11], [3, 0.12], [4, 0.35]]) {
        const rRib = makeMesh(`roof_truss_rib_${ri}`, roofRibGeo, matTrim);
        rRib.position.set(L.hullW * rxFrac, roofBaseY + L.roofH + 0.07 * S, L.hullZ);
        animGroup.add(rRib);
    }
    roofRibGeo.dispose();

    const ventMonitor = markNamedPart(makeMesh(
        'roof_vent_monitor',
        makeRoundedBox(L.hullW * 0.44, 0.54 * S, 1.48 * S, 0.06 * S, 2, 2.5, 0.86),
        matArmor
    ));
    ventMonitor.position.set(-0.22 * S, roofBaseY + L.roofH + 0.24 * S, L.hullZ - 0.22 * S);
    animGroup.add(ventMonitor);

    const ventLouverGeo = makeRecessedPanel(L.hullW * 0.34, 0.26 * S, 0.14 * S, 0.04 * S, 0.08 * S, 0.015 * S);
    for (const sz of [-1, 1]) {
        const vl = makeMesh(`roof_vent_louver_${sz > 0 ? 'f' : 'b'}`, ventLouverGeo, matTrim);
        vl.position.set(-0.22 * S, roofBaseY + L.roofH + 0.26 * S, L.hullZ - 0.22 * S + sz * 0.72 * S);
        vl.rotation.y = sz > 0 ? 0 : Math.PI;
        animGroup.add(vl);
    }
    ventLouverGeo.dispose();

    const roofBeacon = makeMesh('roof_status_strip', makeRoundedBox(L.hullW * 0.28, 0.08 * S, 0.16 * S, 0.02 * S, 1, 2.5), matGlow, false);
    roofBeacon.position.set(-0.22 * S, roofBaseY + L.roofH + 0.52 * S, L.hullZ - 0.22 * S);
    animGroup.add(roofBeacon);

    // 5. Hero Asymmetric Command Tower (Left Shoulder +X) & Rotating Radar Dish
    const towerGroup = makeGroup('control_tower_group');
    const towerX = L.hullW * 0.33;
    const towerZ = L.hullZ + L.hullD * 0.14;
    const towerBaseY = roofBaseY + L.roofH - 0.06 * S;

    const towerBase = markNamedPart(makeMesh(
        'control_tower_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH * 0.55, L.towerD, 0.06 * S, 2, 2.5, 0.94)),
        matArmor
    ));
    towerBase.position.set(towerX, towerBaseY + L.towerH * 0.275, towerZ);
    towerGroup.add(towerBase);

    const towerCabY = towerBaseY + L.towerH * 0.52;
    const towerCab = markNamedPart(makeMesh(
        'control_tower_cab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 1.06, L.towerH * 0.54, L.towerD * 1.08, 0.07 * S, 2, 2.5, 1.04)),
        matRoof
    ));
    towerCab.position.set(towerX, towerCabY + L.towerH * 0.27, towerZ + 0.06 * S);
    towerGroup.add(towerCab);

    const cabViewport = makeMesh(
        'tower_viewport_frame',
        makeRecessedPanel(L.towerW * 0.84, 0.44 * S, 0.18 * S, 0.06 * S, 0.12 * S, 0.015 * S),
        matTrim
    );
    cabViewport.position.set(towerX, towerCabY + L.towerH * 0.28, towerZ + 0.06 * S + L.towerD * 0.54 + 0.02 * S);
    towerGroup.add(cabViewport);

    const cabGlass = makeMesh(
        'tower_viewport_glass',
        makeRoundedBox(L.towerW * 0.70, 0.30 * S, 0.05 * S, 0.01 * S, 1, 2.5),
        matGlass,
        false
    );
    cabGlass.position.set(towerX, towerCabY + L.towerH * 0.28, towerZ + 0.06 * S + L.towerD * 0.54 + 0.03 * S);
    towerGroup.add(cabGlass);

    const cabGlow = makeMesh(
        'tower_console_glow',
        makeRoundedBox(L.towerW * 0.58, 0.16 * S, 0.04 * S, 0.01 * S, 1, 2.5),
        matGlow,
        false
    );
    cabGlow.position.set(towerX, towerCabY + L.towerH * 0.24, towerZ + 0.06 * S + L.towerD * 0.54 - 0.02 * S);
    towerGroup.add(cabGlow);

    const matTowerMotif = makeCanvasDecal('mat_wf_tower_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.trim, primaryColor: pal.faction, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('tower_side_emblem', towerBase, matTowerMotif, [0.58 * S, 0.58 * S], {
        face: '+x', surfaceOffset: 0.012 * S, parent: towerGroup
    });

    const towerTopY = towerCabY + L.towerH * 0.54;
    const radarMast = makeMesh(
        'tower_radar_pedestal',
        makeRoundedBox(0.36 * S, 0.38 * S, 0.36 * S, 0.04 * S, 1, 2.5, 0.84),
        matTrim
    );
    radarMast.position.set(towerX, towerTopY + 0.17 * S, towerZ);
    towerGroup.add(radarMast);

    const radarPivot = mountPivotAtLocal('radar_pivot', towerGroup, [towerX, towerTopY + 0.42 * S, towerZ], {
        role: 'radar_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    const dishProfile = [
        [0, 0],
        [L.rDish * 0.25, 0.03 * S],
        [L.rDish * 0.65, 0.12 * S],
        [L.rDish, 0.28 * S],
        [L.rDish * 0.94, 0.32 * S],
        [L.rDish * 0.55, 0.18 * S],
        [0, 0.08 * S]
    ];
    const dishGeo = makeLatheProfile(dishProfile, 16);
    dishGeo.rotateX(Math.PI * 0.36);
    const radarDish = markNamedPart(makeMesh('tower_radar_dish', dishGeo, matSteel));
    radarDish.position.set(0, 0.22 * S, 0);
    radarPivot.add(radarDish);
    dishGeo.dispose();

    makeStrutBetween('radar_feed_horn', [0, 0.24 * S, 0.02 * S], [0, 0.38 * S, 0.40 * S], [0.03 * S, 0.02 * S], matTrim, {
        parent: radarPivot, embed: 0.02 * S
    });
    const radarTip = makeMesh('radar_emitter_tip', new THREE.SphereGeometry(0.065 * S, 8, 6), matGlow, false);
    radarTip.position.set(0, 0.39 * S, 0.42 * S);
    radarPivot.add(radarTip);

    animGroup.add(towerGroup);

    // 6. Back-3/4 Industrial Detail: Generator Bay, Coolant Silos & Service Hatch
    const hullBackZ = L.hullZ - L.hullD * 0.5;
    const rearGen = markNamedPart(makeMesh(
        'rear_generator_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.42, 1.38 * S, 0.88 * S, 0.06 * S, 2, 2.5, 0.94)),
        matTrim
    ));
    rearGen.position.set(L.hullW * 0.20, hullBaseY + 0.69 * S, hullBackZ - 0.36 * S);
    animGroup.add(rearGen);

    const rearIntake = makeMesh(
        'rear_cooling_intake',
        makeRecessedPanel(L.hullW * 0.30, 0.72 * S, 0.16 * S, 0.05 * S, 0.10 * S, 0.015 * S),
        matSteel
    );
    rearIntake.position.set(L.hullW * 0.20, hullBaseY + 0.76 * S, hullBackZ - 0.80 * S);
    rearIntake.rotation.y = Math.PI;
    animGroup.add(rearIntake);

    const siloProfile = [
        [0, 0],
        [L.rSilo * 0.95, 0],
        [L.rSilo, 0.14 * S],
        [L.rSilo, 1.56 * S],
        [L.rSilo * 0.82, 1.78 * S],
        [L.rSilo * 0.36, 1.92 * S],
        [0, 1.94 * S]
    ];
    const siloGeo = makeLatheProfile(siloProfile, 14);
    const siloBandGeo = makeLatheProfile([
        [0, 0], [L.rSilo * 1.06, 0], [L.rSilo * 1.06, 0.12 * S], [0, 0.12 * S]
    ], 14);
    for (const [si, sxOff] of [[1, -L.hullW * 0.34], [2, -L.hullW * 0.14]]) {
        const silo = makeMesh(`rear_coolant_silo_${si}`, siloGeo, matSteel);
        silo.position.set(sxOff, hullBaseY, hullBackZ - 0.48 * S);
        const band = makeMesh(`rear_silo_band_${si}`, siloBandGeo, matHazard);
        band.position.set(sxOff, hullBaseY + 1.12 * S, hullBackZ - 0.48 * S);
        animGroup.add(silo, band);
        makeStrutBetween(`silo_conduit_${si}`, [sxOff, hullBaseY + 1.48 * S, hullBackZ - 0.48 * S], [sxOff, hullBaseY + 1.48 * S, hullBackZ + 0.12 * S], 0.065 * S, matTrim, {
            parent: animGroup, embed: 0.03 * S
        });
    }
    siloGeo.dispose();
    siloBandGeo.dispose();

    // 7. Side Supply Alcove (-X) & Armored Pipework (+X)
    const sideCrateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.48 * S, 0.62 * S, 0.04 * S, 1, 2.5));
    const crate1 = makeMesh('side_supply_crate_1', sideCrateGeo, matHazard);
    crate1.position.set(-L.hullW * 0.5 - 0.34 * S, L.plinthH + 0.23 * S, L.hullZ + 0.65 * S);
    const crate2 = makeMesh('side_supply_crate_2', sideCrateGeo, matArmor);
    crate2.position.set(-L.hullW * 0.5 - 0.34 * S, L.plinthH + 0.23 * S, L.hullZ - 0.12 * S);
    const crate3 = makeMesh('side_supply_crate_3', sideCrateGeo, matTrim);
    crate3.position.set(-L.hullW * 0.5 - 0.34 * S, L.plinthH + 0.69 * S, L.hullZ + 0.28 * S);
    animGroup.add(crate1, crate2, crate3);
    sideCrateGeo.dispose();

    const sideHatch = makeMesh(
        'side_service_hatch',
        makeRecessedPanel(0.18 * S, 1.24 * S, 0.86 * S, 0.08 * S, 0.10 * S, 0.02 * S, { upAxis: '+x' }),
        matTrim
    );
    sideHatch.position.set(L.hullW * 0.5 + 0.04 * S, hullBaseY + 0.94 * S, L.hullZ - 0.55 * S);
    animGroup.add(sideHatch);

    // 8. Conditional Structure: Twin Industrial Smokestacks & Overhead Crane Gantry
    let exhaustSocketPos = [-0.22 * S, roofBaseY + L.roofH + 0.56 * S, L.hullZ - 0.22 * S];
    if (hasGantryAndStacks) {
        const stackProfile = [
            [0, 0],
            [L.rStack * 1.18, 0],
            [L.rStack * 1.12, 0.35 * S],
            [L.rStack * 0.92, 1.85 * S],
            [L.rStack * 0.82, 2.15 * S],
            [L.rStack * 1.02, 2.28 * S],
            [L.rStack * 0.96, 2.42 * S],
            [0, 2.42 * S]
        ];
        const stackGeo = makeLatheProfile(stackProfile, 14);
        const stackRingGeo = makeLatheProfile([
            [0, 0], [L.rStack * 1.06, 0], [L.rStack * 1.06, 0.14 * S], [0, 0.14 * S]
        ], 14);
        const stackX = -L.hullW * 0.34;
        for (const [si, szOff] of [[1, L.hullZ - L.hullD * 0.24], [2, L.hullZ + L.hullD * 0.08]]) {
            const stack = markNamedPart(makeMesh(`factory_smokestack_${si}`, stackGeo, matTrim));
            stack.position.set(stackX, roofBaseY + L.roofH - 0.10 * S, szOff);
            const ring = makeMesh(`smokestack_ring_${si}`, stackRingGeo, matSteel);
            ring.position.set(stackX, roofBaseY + L.roofH + 1.25 * S, szOff);
            animGroup.add(stack, ring);
            makeStrutBetween(`stack_brace_${si}`, [stackX + 0.24 * S, roofBaseY + L.roofH + 0.85 * S, szOff], [stackX + 0.86 * S, roofBaseY + L.roofH - 0.04 * S, szOff], 0.045 * S, matSteel, {
                parent: animGroup, embed: 0.03 * S
            });
        }
        exhaustSocketPos = [stackX, roofBaseY + L.roofH + 2.34 * S, L.hullZ - L.hullD * 0.24];
        stackGeo.dispose();
        stackRingGeo.dispose();

        // Front Overhead Crane Gantry Spanning the Rollout Pad
        const gantryW = L.bayOpenW + 1.18 * S;
        const gantryH = L.bayOpenH + 1.05 * S;
        const gantryZ = apronZ + 0.18 * S;
        const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, gantryH, 0.34 * S, 0.04 * S, 1, 2.5));
        const beaconGeo = new THREE.SphereGeometry(0.095 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const gx = sx * (gantryW * 0.5);
            const pil = markNamedPart(makeMesh(`gantry_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matTrim));
            pil.position.set(gx, L.plinthH + gantryH * 0.5 - 0.02 * S, gantryZ);
            animGroup.add(pil);
            makeStrutBetween(`gantry_tie_${sx > 0 ? 'l' : 'r'}`, [gx, L.plinthH + gantryH - 0.28 * S, gantryZ], [gx, L.plinthH + gantryH - 0.28 * S, hullFrontZ - 0.04 * S], 0.07 * S, matSteel, {
                parent: animGroup, embed: 0.03 * S
            });
            const bLamp = makeMesh(`gantry_beacon_${sx > 0 ? 'l' : 'r'}`, beaconGeo, matGlow, false);
            bLamp.position.set(gx, L.plinthH + gantryH + 0.26 * S, gantryZ);
            animGroup.add(bLamp);
        }
        pillarGeo.dispose();
        beaconGeo.dispose();

        const crossBeam = markNamedPart(makeMesh(
            'gantry_crossbeam',
            bakeConvexEdgeHighlight(makeRoundedBox(gantryW + 0.44 * S, 0.34 * S, 0.42 * S, 0.04 * S, 2, 2.5)),
            matHazard
        ));
        crossBeam.position.set(0, L.plinthH + gantryH + 0.06 * S, gantryZ);
        animGroup.add(crossBeam);

        const trolley = markNamedPart(makeMesh(
            'gantry_crane_trolley',
            makeRoundedBox(0.68 * S, 0.32 * S, 0.56 * S, 0.04 * S, 1, 2.5),
            matSteel
        ));
        trolley.position.set(-0.32 * S, L.plinthH + gantryH - 0.16 * S, gantryZ);
        animGroup.add(trolley);

        makeStrutBetween('gantry_hoist_cable', [-0.32 * S, L.plinthH + gantryH - 0.28 * S, gantryZ], [-0.32 * S, L.plinthH + gantryH - 0.86 * S, gantryZ], 0.024 * S, matTrim, {
            parent: animGroup, embed: 0.02 * S
        });
        const hookBlock = makeMesh('gantry_hook_block', makeRoundedBox(0.24 * S, 0.22 * S, 0.20 * S, 0.03 * S, 1, 2.5), matHazard);
        hookBlock.position.set(-0.32 * S, L.plinthH + gantryH - 0.90 * S, gantryZ);
        animGroup.add(hookBlock);
    }

    // 9. Bounded-Autonomy Building Sockets (4 Entity Sockets) & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.08 * S, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
        accepts: ['character_driver', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [-0.22 * S, roofBaseY + L.roofH + 0.56 * S, L.hullZ - 0.22 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('vfx_exhaust_1', animGroup, exhaustSocketPos, [0, 0, 0], {
        accepts: ['vfx_thruster', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [-L.hullW * 0.36, hullBaseY + 1.65 * S, hullFrontZ + 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(mainHull, { name: 'col_factory_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerGroup, { name: 'col_factory_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_factory_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
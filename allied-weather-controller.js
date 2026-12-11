// Asset: allied_weather_controller | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Armored stepped concrete/steel plinth + tapered Allied reactor bunker + asymmetric telemetry/coolant banks
// + multi-ring Tesla ionizer spire + dual counter-rotating rotary_mechanism emitter arrays + pulsing plasma storm core.

export const meta = {
    id: 'allied_weather_controller',
    name: 'Allied Weather Controller',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'superweapon_emitter', 'night_beacons', 'pipe_ports'],
    sceneTags: ['rts', 'allied', 'weather_controller', 'superweapon', 'tower', 'tesla', 'radar', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_cobalt', options: ['allied_cobalt', 'arctic_command', 'stealth_radar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.6, step: 0.3 },
        coilRings: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasRadarAndCapacitors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Cobalt Command',
            values: { colorway: 'allied_cobalt', accentColor: '', spireHeight: 4.6, coilRings: 3, hasRadarAndCapacitors: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Outpost Array',
            values: { colorway: 'arctic_command', accentColor: '', spireHeight: 3.8, coilRings: 2, hasRadarAndCapacitors: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Overcharged Storm Spire',
            values: { colorway: 'allied_cobalt', accentColor: '', spireHeight: 5.6, coilRings: 4, hasRadarAndCapacitors: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Storm Charging (Night)',
            values: { colorway: 'allied_cobalt', accentColor: '#00E5FF', spireHeight: 4.9, coilRings: 3, hasRadarAndCapacitors: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stealth Radar Tower',
            values: { colorway: 'stealth_radar', accentColor: '#FF9E2C', spireHeight: 5.0, coilRings: 4, hasRadarAndCapacitors: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['allied_prism_tower', 'allied_chronosphere_pad', 'allied_power_plant', 'allied_command_radar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeLightningBoltGeo, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_cobalt', 'arctic_command', 'stealth_radar'], 'allied_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 3.8, 5.6, 4.6);
    const coilRings = clampInt(options.coilRings, 2, 4, 3);
    const hasRadarAndCapacitors = options.hasRadarAndCapacitors !== undefined ? Boolean(options.hasRadarAndCapacitors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, coilRings, hasRadarAndCapacitors, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_cobalt: {
            armor: '#DCE4EC', faction: '#2F6FD6', iron: '#3A414A', concrete: '#7A828E',
            coil: '#D4A24C', spinSteel: '#B8C4D0', glass: '#8FD3F4', glow: '#00E5FF'
        },
        arctic_command: {
            armor: '#EEF5FB', faction: '#3A82B8', iron: '#424C58', concrete: '#8A94A0',
            coil: '#C8B08A', spinSteel: '#D0DCE8', glass: '#A8E4FF', glow: '#38F2FF'
        },
        stealth_radar: {
            armor: '#8A96A4', faction: '#243B5E', iron: '#2A3038', concrete: '#525964',
            coil: '#D4A24C', spinSteel: '#7C8794', glass: '#8FD3F4', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const deckH = 0.16 * S;
    const bunkerH = 1.62 * S;
    const bunkerBaseY = plinthH + deckH - 0.02 * S;
    const bunkerTopY = bunkerBaseY + bunkerH;
    const spireH = spireHeight * S;
    const spireTopY = bunkerTopY + spireH;

    const L = strictLayout({
        S,
        coilRings,
        hasRadarAndCapacitors,
        plinthW: 4.8 * S,
        plinthD: 4.8 * S,
        plinthH,
        deckW: 4.32 * S,
        deckD: 4.32 * S,
        deckH,
        bunkerW: 2.86 * S,
        bunkerD: 2.86 * S,
        bunkerH,
        bunkerBaseY,
        bunkerTopY,
        bunkerTaper: 0.90,
        spireH,
        spireTopY,
        rPedestal: 0.92 * S,
        rSpireBase: 0.44 * S,
        rSpireTop: 0.22 * S,
        rRotorRing: 1.08 * S,
        rInnerRing: 0.72 * S,
        rCore: 0.34 * S,
        rotorY: bunkerTopY + spireH * 0.46,
        innerRingY: bunkerTopY + spireH * 0.74,
        coreY: spireTopY + 0.36 * S
    });

    const matConcrete = makeMat('mat_wc_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_wc_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matFaction = makeMat('mat_wc_faction', 'secondary_trim', {
        color: pal.faction, roughness: 0.42, metalness: 0.16
    });
    const matIron = makeMat('mat_wc_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines'
    });
    const matSpinSteel = makeMat('mat_wc_spin_steel', 'metal_hardware', {
        color: pal.spinSteel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCoilBrass = makeMat('mat_wc_coil_brass', 'metal_hardware', {
        color: pal.coil, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_wc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_wc_emissive_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.15, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wc_concrete) matByName.mat_wc_concrete.color.set(p.concrete);
        if (matByName.mat_wc_armor) matByName.mat_wc_armor.color.set(p.armor);
        if (matByName.mat_wc_faction) matByName.mat_wc_faction.color.set(p.faction);
        if (matByName.mat_wc_iron) matByName.mat_wc_iron.color.set(p.iron);
        if (matByName.mat_wc_spin_steel) matByName.mat_wc_spin_steel.color.set(p.spinSteel);
        if (matByName.mat_wc_coil_brass) matByName.mat_wc_coil_brass.color.set(p.coil);
        if (matByName.mat_wc_glass) matByName.mat_wc_glass.color.set(p.glass);
        if (matByName.mat_wc_emissive_core) {
            matByName.mat_wc_emissive_core.color.set(g);
            setDayEmissive(matByName.mat_wc_emissive_core, g, 0.35);
            setNightEmissive(matByName.mat_wc_emissive_core, g, 1.65);
        }
    });

    // --- 1. Stepped Armored Foundation Plinth ---
    const plinthBase = markNamedPart(makeMesh(
        'wc_concrete_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45),
        matConcrete
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const deckSlab = markNamedPart(makeMesh(
        'wc_armored_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.5)),
        matIron
    ));
    deckSlab.position.set(0, L.plinthH + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(deckSlab);

    const bollardGeo = makeRoundedBox(0.32 * S, 0.26 * S, 0.32 * S, 0.04 * S, 2, 2.5);
    const bollardCapGeo = makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.deckW * 0.5 - 0.26 * S);
            const bz = sz * (L.deckD * 0.5 - 0.26 * S);
            const bMesh = makeMesh(`wc_corner_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matConcrete);
            bMesh.position.set(bx, L.plinthH + L.deckH + 0.11 * S, bz);
            const bCap = makeMesh(`wc_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardCapGeo, matFaction);
            bCap.position.set(bx, L.plinthH + L.deckH + 0.26 * S, bz);
            animGroup.add(bMesh, bCap);
        }
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // --- 2. Tapered Armored Reactor Bunker ---
    const bunker = markNamedPart(makeMesh(
        'wc_reactor_bunker',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.10 * S, 2, 2.45, L.bunkerTaper)),
        matArmor
    ));
    bunker.position.set(0, L.bunkerBaseY + L.bunkerH * 0.5, 0);
    animGroup.add(bunker);

    const factionBand = markNamedPart(makeMesh(
        'wc_allied_armor_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW * 0.96, 0.30 * S, L.bunkerD * 0.96, 0.06 * S, 2, 2.5, 0.96)),
        matFaction
    ));
    factionBand.position.set(0, L.bunkerTopY - 0.22 * S, 0);
    animGroup.add(factionBand);

    const roofCap = makeMesh(
        'wc_bunker_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW * 0.84, 0.16 * S, L.bunkerD * 0.84, 0.05 * S, 2, 2.5)),
        matIron
    );
    roofCap.position.set(0, L.bunkerTopY + 0.06 * S, 0);
    animGroup.add(roofCap);

    // Four diagonal armored buttresses bracing bunker corners to deck
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 1.08 * S, 0.56 * S, 0.05 * S, 2, 2.5, 0.72));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bt = makeMesh(`wc_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matIron);
            bt.position.set(sx * (L.bunkerW * 0.44), L.bunkerBaseY + 0.52 * S, sz * (L.bunkerD * 0.44));
            bt.rotation.y = Math.atan2(sx, sz);
            animGroup.add(bt);
        }
    }
    buttressGeo.dispose();

    // Front (+Z) Recessed Blast Entry Vestibule + Allied Weather Emblem Decal
    const frontWallZ = L.bunkerD * 0.5;
    const vestibule = markNamedPart(makeMesh(
        'wc_front_vestibule',
        makeRecessedPanel(1.24 * S, 1.18 * S, 0.34 * S, 0.11 * S, 0.20 * S, 0.024 * S),
        matIron
    ));
    vestibule.position.set(0, L.bunkerBaseY + 0.60 * S, frontWallZ + 0.10 * S);
    animGroup.add(vestibule);

    const entryStep = makeMesh('wc_entry_step', makeRoundedBox(1.42 * S, 0.10 * S, 0.44 * S, 0.025 * S, 1, 2.5), matConcrete);
    entryStep.position.set(0, L.plinthH + L.deckH + 0.04 * S, frontWallZ + 0.36 * S);
    animGroup.add(entryStep);

    const matAlliedCrest = makeCanvasDecal('mat_wc_allied_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2A3A';
        ctx2d.fillRect(0, 0, w, h);
        // Hazard stripes bottom bar
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(0, h * 0.80, w, h * 0.20);
        ctx2d.fillStyle = '#202630';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h * 0.80);
            ctx2d.lineTo(i * 64 + 32, h * 0.80);
            ctx2d.lineTo(i * 64 + 8, h);
            ctx2d.lineTo(i * 64 - 24, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        // Allied lightning-storm emblem ring
        ctx2d.strokeStyle = '#38B6FF';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.40, w * 0.26, 0, Math.PI * 2);
        ctx2d.stroke();
        // Lightning bolt icon
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.54, h * 0.19);
        ctx2d.lineTo(w * 0.39, h * 0.42);
        ctx2d.lineTo(w * 0.50, h * 0.42);
        ctx2d.lineTo(w * 0.45, h * 0.61);
        ctx2d.lineTo(w * 0.62, h * 0.36);
        ctx2d.lineTo(w * 0.51, h * 0.36);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('WEATHER CTRL', w * 0.5, h * 0.74, w * 0.86);
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('wc_blast_door_emblem', vestibule, matAlliedCrest, [0.92 * S, 0.88 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.20 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear (-Z) Heat-Sink Radiator Louvers & Transformer Bank (Back 3/4 polish)
    const finGeo = makeRoundedBox(1.56 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`wc_rear_radiator_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(0, L.bunkerBaseY + 0.36 * S + f * 0.28 * S, -(L.bunkerD * 0.5 + 0.06 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearVentGlow = makeMesh('wc_rear_vent_strip', makeRoundedBox(1.24 * S, 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.6), matGlow, false);
    rearVentGlow.position.set(0, L.bunkerBaseY + 1.38 * S, -(L.bunkerD * 0.5 - 0.04 * S));
    animGroup.add(rearVentGlow);

    // --- 3. Hero Asymmetric Ancillaries (Strictly Below Rotary Sweep Plane) ---
    if (L.hasRadarAndCapacitors) {
        // Left (+X) Side: Atmospheric Telemetry Console & Comms Dish
        const consoleX = L.bunkerW * 0.5 + 0.36 * S;
        const consoleBox = markNamedPart(makeMesh(
            'wc_telemetry_console',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.96 * S, 1.18 * S, 0.05 * S, 2, 2.5)),
            matIron
        ));
        consoleBox.position.set(consoleX, L.bunkerBaseY + 0.48 * S, 0.14 * S);
        animGroup.add(consoleBox);

        const matTelemetry = makeCanvasDecal('mat_wc_telemetry_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1B2A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1E5B88';
            ctx2d.lineWidth = 4;
            for (let g = 1; g < 6; g++) {
                ctx2d.beginPath(); ctx2d.moveTo(0, (h / 6) * g); ctx2d.lineTo(w, (h / 6) * g); ctx2d.stroke();
                ctx2d.beginPath(); ctx2d.moveTo((w / 6) * g, 0); ctx2d.lineTo((w / 6) * g, h); ctx2d.stroke();
            }
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            for (let r = 1; r <= 3; r++) {
                ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.48, w * 0.11 * r, 0, Math.PI * 2); ctx2d.stroke();
            }
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('ION STORM 98%', w * 0.5, h * 0.90, w * 0.88);
        }, {
            width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('wc_telemetry_display', consoleBox, matTelemetry, [0.84 * S, 0.54 * S], {
            face: '+x', offsetUV: [0, 0.08 * S], surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Side low-profile comms mast strictly below rotorY
        const mastBase = makeMesh('wc_comms_mast_base', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.14 * S], [0.07 * S, 0.22 * S], [0.06 * S, 0.62 * S], [0, 0.62 * S]], 12), matArmor);
        mastBase.position.set(consoleX + 0.04 * S, L.bunkerBaseY + 0.94 * S, -0.22 * S);
        animGroup.add(mastBase);

        const dishGeo = makeLatheProfile([[0, 0], [0.12 * S, 0.02 * S], [0.28 * S, 0.09 * S], [0.32 * S, 0.12 * S], [0.29 * S, 0.14 * S], [0.08 * S, 0.05 * S], [0, 0.04 * S]], 16);
        const dishMesh = markNamedPart(makeMesh('wc_comms_dish', dishGeo, matArmor));
        dishMesh.position.set(consoleX + 0.04 * S, L.bunkerBaseY + 1.56 * S, -0.22 * S);
        dishMesh.rotation.set(0.65, 0.45, 0);
        animGroup.add(dishMesh);
        dishGeo.dispose();

        // Right (-X) Side: Twin Coolant Condenser Tanks + Brass Gauge + Power Conduit
        const tankX = -(L.bunkerW * 0.5 + 0.40 * S);
        const tankGeo = makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.30 * S, 0.08 * S], [0.30 * S, 0.92 * S],
            [0.24 * S, 1.04 * S], [0.12 * S, 1.09 * S], [0, 1.09 * S]
        ], 16);
        for (const [ti, tz] of [[1, -0.44 * S], [2, 0.44 * S]]) {
            const tank = markNamedPart(makeMesh(`wc_coolant_tank_${ti}`, tankGeo, matArmor));
            tank.position.set(tankX, L.bunkerBaseY, tz);
            animGroup.add(tank);

            const bandGeo = new THREE.TorusGeometry(0.305 * S, 0.028 * S, 8, 16);
            bandGeo.rotateX(Math.PI * 0.5);
            const band = makeMesh(`wc_tank_band_${ti}`, bandGeo, matFaction);
            band.position.set(tankX, L.bunkerBaseY + 0.54 * S, tz);
            animGroup.add(band);
            bandGeo.dispose();

            const pipeGeo = makeTaperedTube([
                [tankX, L.bunkerBaseY + 1.04 * S, tz],
                [tankX + 0.14 * S, L.bunkerBaseY + 1.24 * S, tz],
                [-(L.bunkerW * 0.44), L.bunkerBaseY + 1.20 * S, tz]
            ], 0.055 * S, 10, 10);
            animGroup.add(makeMesh(`wc_coolant_pipe_${ti}`, pipeGeo, matCoilBrass));
            pipeGeo.dispose();
        }
        tankGeo.dispose();

        // Circular Pressure Dial Housing on front coolant tank
        const dialHousingGeo = makeLatheProfile([[0, 0], [0.17 * S, 0], [0.17 * S, 0.09 * S], [0, 0.09 * S]], 16);
        dialHousingGeo.rotateX(Math.PI * 0.5);
        const dialHousing = makeMesh('wc_pressure_dial_housing', dialHousingGeo, matIron);
        dialHousing.position.set(tankX, L.bunkerBaseY + 0.62 * S, 0.72 * S);
        animGroup.add(dialHousing);
        dialHousingGeo.dispose();

        const matGauge = makeCanvasDecal('mat_wc_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181E28';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.28); ctx2d.stroke();
        }, {
            width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('wc_pressure_gauge_face', dialHousing, matGauge, [0.28 * S, 0.28 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // --- 4. Central Tesla Ionizer Spire & Stacked Inductance Coils ---
    const pedestalGeo = makeLatheProfile([
        [0, 0], [L.rPedestal, 0], [L.rPedestal * 0.96, 0.24 * S],
        [L.rPedestal * 0.78, 0.46 * S], [L.rSpireBase * 1.18, 0.62 * S], [0, 0.62 * S]
    ], 16);
    const spirePedestal = markNamedPart(makeMesh('wc_spire_pedestal', pedestalGeo, matIron));
    spirePedestal.position.set(0, L.bunkerTopY + 0.08 * S, 0);
    animGroup.add(spirePedestal);
    pedestalGeo.dispose();

    const spireColGeo = makeLatheProfile([
        [0, 0], [L.rSpireBase, 0], [L.rSpireBase * 0.92, L.spireH * 0.35],
        [L.rSpireTop * 1.18, L.spireH * 0.78], [L.rSpireTop, L.spireH], [0, L.spireH]
    ], 16);
    const spireColumn = markNamedPart(makeMesh('wc_spire_core_column', spireColGeo, matArmor));
    spireColumn.position.set(0, L.bunkerTopY + 0.12 * S, 0);
    animGroup.add(spireColumn);
    spireColGeo.dispose();

    // Stacked copper/brass inductance coil rings (controlled by coilRings knob)
    for (let c = 0; c < L.coilRings; c++) {
        const frac = 0.22 + (c / Math.max(1, L.coilRings - 1)) * 0.56;
        const cy = L.bunkerTopY + L.spireH * frac;
        const rCoil = (0.64 - frac * 0.24) * S;
        const ringGeo = new THREE.TorusGeometry(rCoil, 0.072 * S, 10, 22);
        ringGeo.rotateX(Math.PI * 0.5);
        const coilMesh = markNamedPart(makeMesh(`wc_inductance_coil_${c + 1}`, ringGeo, matCoilBrass));
        coilMesh.position.set(0, cy, 0);
        animGroup.add(coilMesh);
        ringGeo.dispose();

        // Insulator collar holding the ring to the central column
        const collarGeo = makeLatheProfile([
            [0, -0.05 * S], [rCoil * 0.86, -0.05 * S], [rCoil * 0.86, 0.05 * S], [0, 0.05 * S]
        ], 14);
        const collar = makeMesh(`wc_coil_insulator_${c + 1}`, collarGeo, matIron);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);
        collarGeo.dispose();
    }

    // --- 5. Primary Rotary Weather-Emitter Array (`rotor_pivot`) ---
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewHubGeo = makeLatheProfile([
        [0, -0.22 * S], [0.56 * S, -0.22 * S], [0.62 * S, -0.10 * S],
        [0.62 * S, 0.10 * S], [0.56 * S, 0.22 * S], [0, 0.22 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('wc_rotor_slew_hub', slewHubGeo, matSpinSteel)));
    slewHubGeo.dispose();

    const outerRingGeo = new THREE.TorusGeometry(L.rRotorRing, 0.062 * S, 10, 24);
    outerRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('wc_rotor_outer_ring', outerRingGeo, matFaction)));
    outerRingGeo.dispose();

    // 3 Symmetrical Swept Weather-Emitter Pylons (120 deg apart, centered around [0, 0, 0])
    const emitterArmGeo = makeTaperedTube([
        [0.52 * S, 0, 0],
        [L.rRotorRing, 0.08 * S, 0],
        [L.rRotorRing * 1.06, 0.72 * S, 0],
        [L.rRotorRing * 0.84, 1.48 * S, 0]
    ], [0.09 * S, 0.085 * S, 0.072 * S, 0.048 * S], 12, 10);
    const finBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.72 * S, 0.055 * S, 0.014 * S, 1, 2.6));
    const tipOrbGeo = new THREE.SphereGeometry(0.085 * S, 10, 8);

    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const armGroup = makeGroup(`wc_emitter_pylon_group_${i + 1}`);
        armGroup.rotation.y = ang;

        const armMesh = markNamedPart(makeMesh(`wc_emitter_arm_${i + 1}`, emitterArmGeo, matSpinSteel));
        const finMesh = makeMesh(`wc_emitter_fin_${i + 1}`, finBladeGeo, matFaction);
        finMesh.position.set(L.rRotorRing * 1.08, 0.54 * S, 0);
        finMesh.rotation.z = 0.14;

        const tipCap = makeMesh(`wc_emitter_tip_cap_${i + 1}`, tipOrbGeo, matGlow, false);
        tipCap.position.set(L.rRotorRing * 0.84, 1.52 * S, 0);

        // Lower radial brace connecting outer ring back to slew hub
        makeStrutBetween(`wc_rotor_spoke_${i + 1}`, [0.54 * S, -0.06 * S, 0], [L.rRotorRing, 0, 0], 0.045 * S, matCoilBrass, {
            parent: armGroup, embed: 0.03 * S
        });

        armGroup.add(armMesh, finMesh, tipCap);
        rotorPivot.add(armGroup);
    }
    emitterArmGeo.dispose();
    finBladeGeo.dispose();
    tipOrbGeo.dispose();

    // --- 6. Counter-Rotating Upper Ionizer Ring (`ring_inner_pivot`) ---
    const innerRingPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.innerRingY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const gyroRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.048 * S, 8, 22);
    gyroRingGeo.rotateX(Math.PI * 0.5);
    innerRingPivot.add(markNamedPart(makeMesh('wc_inner_gyro_ring', gyroRingGeo, matCoilBrass)));
    gyroRingGeo.dispose();

    const prongGeo = makeRoundedBox(0.28 * S, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.6);
    for (let p = 0; p < 4; p++) {
        const pang = (p * Math.PI) * 0.5;
        const pGroup = makeGroup(`wc_inner_prong_grp_${p + 1}`);
        pGroup.rotation.y = pang;
        const prong = makeMesh(`wc_inner_prong_${p + 1}`, prongGeo, matSpinSteel);
        prong.position.set(L.rInnerRing - 0.16 * S, 0, 0);
        pGroup.add(prong);
        innerRingPivot.add(pGroup);
    }
    prongGeo.dispose();

    // --- 7. Spire Apex Crown & Floating Storm Plasma Core (`core_pivot`) ---
    const apexCapGeo = makeLatheProfile([
        [0, 0], [0.36 * S, 0], [0.42 * S, 0.10 * S], [0.30 * S, 0.24 * S], [0, 0.24 * S]
    ], 14);
    const apexCap = markNamedPart(makeMesh('wc_spire_apex_cap', apexCapGeo, matIron));
    apexCap.position.set(0, L.spireTopY - 0.06 * S, 0);
    animGroup.add(apexCap);
    apexCapGeo.dispose();

    for (let k = 0; k < 4; k++) {
        const kang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
        const cx = Math.cos(kang);
        const cz = Math.sin(kang);
        makeStrutBetween(
            `wc_crown_prong_${k + 1}`,
            [cx * 0.26 * S, L.spireTopY + 0.08 * S, cz * 0.26 * S],
            [cx * 0.54 * S, L.spireTopY + 0.64 * S, cz * 0.54 * S],
            [0.042 * S, 0.020 * S],
            matCoilBrass,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.06 * S, 0.06 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.9 }
    }));
    const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const plasmaCore = markNamedPart(makeMesh('wc_plasma_storm_core', new THREE.SphereGeometry(L.rCore * 0.68, 16, 12), matGlow, false));
    plasmaCore.userData.allowFloat = true;
    const glassShell = markNamedPart(makeMesh('wc_plasma_containment_orb', new THREE.SphereGeometry(L.rCore, 16, 12), matGlass, false));
    glassShell.userData.allowFloat = true;
    coreOffset.add(plasmaCore, glassShell);

    // Subtle localized electric discharge arcs bridging apex prongs to core
    for (let a = 0; a < 2; a++) {
        const aang = a * Math.PI + Math.PI * 0.25;
        const arcGeo = makeLightningBoltGeo(
            [Math.cos(aang) * 0.44 * S, -0.06 * S, Math.sin(aang) * 0.44 * S],
            [0, 0, 0],
            { segments: 6, jaggedness: 0.055 * S, radius: 0.018 * S, branches: 0, seed: 41 + a * 17, vfxFadeEnds: true }
        );
        const arcMesh = makeMesh(`wc_core_arc_${a + 1}`, arcGeo, matGlow, false);
        arcMesh.userData.allowFloat = true;
        coreOffset.add(arcMesh);
        arcGeo.dispose();
    }

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH + L.deckH, frontWallZ + 0.46 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.bunkerTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', coreOffset, [0, L.rCore + 0.06 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-(L.bunkerW * 0.5 + 0.72 * S), L.bunkerBaseY + 0.54 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, deckSlab, bunker], { name: 'col_wc_base_bunker', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spirePedestal, spireColumn], { name: 'col_wc_spire_column', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_wc_rotor_array', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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
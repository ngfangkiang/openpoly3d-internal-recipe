// Asset: broken_gunner_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Asymmetric battle-damaged combat gunner drone with spinning left ducted rotor, snapped right boom, and dorsal twin-barrel turret.

export const meta = {
    id: 'broken_gunner_drone',
    name: 'Broken Gunner Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_gunner', 'battle_damaged'],
    sceneTags: ['drone', 'gunner', 'broken', 'damaged', 'turret', 'scifi', 'space', 'combat'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'salvage_olive', options: ['salvage_olive', 'orbital_slate', 'hazard_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorBlades: { type: 'number', group: 'proportion', default: 4, min: 2, max: 6, step: 1 },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        hasSparkCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Salvage Olive Gunner',
            values: { colorway: 'salvage_olive', accentColor: '', rotorBlades: 4, hasArmorShield: true, hasSparkCore: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Light Frame',
            values: { colorway: 'orbital_slate', accentColor: '', rotorBlades: 2, hasArmorShield: false, hasSparkCore: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Rust Interceptor',
            values: { colorway: 'hazard_rust', accentColor: '', rotorBlades: 6, hasArmorShield: true, hasSparkCore: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Sparking Distress',
            values: { colorway: 'salvage_olive', accentColor: '#00E5FF', rotorBlades: 4, hasArmorShield: false, hasSparkCore: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Armored Patrol Variant',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', rotorBlades: 3, hasArmorShield: true, hasSparkCore: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['recon_scout_drone', 'automated_sentry_turret', 'salvage_repair_bay', 'damaged_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['salvage_olive', 'orbital_slate', 'hazard_rust'], 'salvage_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorBlades = clampInt(options.rotorBlades, 2, 6, 4);
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const hasSparkCore = options.hasSparkCore !== undefined ? Boolean(options.hasSparkCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorBlades, hasArmorShield, hasSparkCore, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        salvage_olive: { armor: '#556352', frame: '#363C45', steel: '#B8C4D0', brass: '#C88D48', rubber: '#262A30', glow: '#FF9E2C' },
        orbital_slate: { armor: '#4A596B', frame: '#2E343D', steel: '#CFD9E3', brass: '#D4A24C', rubber: '#22262C', glow: '#00E5FF' },
        hazard_rust: { armor: '#8A4E38', frame: '#393638', steel: '#A8B2BC', brass: '#D69A3A', rubber: '#252428', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.salvage_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        skidHalfX: 0.34 * S,
        skidLen: 0.78 * S,
        rSkid: 0.036 * S,
        hullW: 0.62 * S,
        hullH: 0.36 * S,
        hullD: 0.72 * S,
        hullY: 0.46 * S,
        rotorX: 0.66 * S,
        rotorY: 0.56 * S,
        rotorZ: -0.02 * S,
        rDuct: 0.25 * S,
        rRotor: 0.21 * S,
        rHub: 0.058 * S,
        turretY: 0.84 * S,
        turretZ: 0.05 * S,
        rTurret: 0.16 * S,
        rBarrel: 0.028 * S,
        barrelLen: 0.44 * S,
        rLens: 0.088 * S,
        recoilStroke: 0.075 * S,
        rotorBlades,
        hasArmorShield,
        hasSparkCore
    });

    const matArmor = makeMat('mat_drone_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_drone_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.58, metalness: 0.34, hdrMetalness: 0.62,
        microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_drone_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_drone_copper', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matLens = makeMat('mat_drone_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.salvage_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_armor) matByName.mat_drone_armor.color.set(p.armor);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_steel) matByName.mat_drone_steel.color.set(p.steel);
        if (matByName.mat_drone_rotor) matByName.mat_drone_rotor.color.set(p.steel);
        if (matByName.mat_drone_copper) matByName.mat_drone_copper.color.set(p.brass);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.36);
            setNightEmissive(matByName.mat_drone_glow, g, 1.60);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis_root', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    // Grounded landing skids (flat on y = 0, right skid slightly buckled inward for battle-damaged stance)
    const skidFootGeo = makeRoundedBox(0.085 * S, 0.055 * S, L.skidLen, 0.018 * S, 2, 2.5);
    const skidPadGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.14 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const isBrokenSide = sgn < 0;
        const xSkid = sgn * (isBrokenSide ? L.skidHalfX * 0.90 : L.skidHalfX);
        const skid = makeMesh(`drone_skid_${sgn > 0 ? 'l' : 'r'}`, skidFootGeo, matRubber);
        skid.position.set(xSkid, 0.028 * S, isBrokenSide ? 0.03 * S : 0);
        if (isBrokenSide) skid.rotation.y = 0.09;
        chassisPivot.add(skid);

        for (const sz of [-1, 1]) {
            const pad = makeMesh(`drone_skid_pad_${sgn > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, skidPadGeo, matFrame);
            pad.position.set(xSkid, 0.052 * S, sz * (L.skidLen * 0.36));
            chassisPivot.add(pad);
        }

        // Twin landing shock struts bridging skids into main hull belly
        makeStrutBetween(
            `drone_strut_fwd_${sgn > 0 ? 'l' : 'r'}`,
            [xSkid, 0.048 * S, 0.22 * S],
            [sgn * 0.22 * S, L.hullY - 0.11 * S, 0.16 * S],
            [0.028 * S, 0.024 * S], matSteel, { embed: 0.02 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `drone_strut_aft_${sgn > 0 ? 'l' : 'r'}`,
            [xSkid, 0.048 * S, -0.22 * S],
            [sgn * 0.22 * S, L.hullY - 0.11 * S, -0.18 * S],
            [0.028 * S, 0.024 * S], matSteel, { embed: 0.02 * S, parent: chassisPivot }
        );
    }
    skidFootGeo.dispose();
    skidPadGeo.dispose();

    // Cross-brace between skids
    makeStrutBetween('drone_skid_crossbar', [-L.skidHalfX * 0.88, 0.055 * S, -0.20 * S], [L.skidHalfX, 0.055 * S, -0.20 * S], 0.022 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });

    // Subtle battle-damaged hull list inside offset group (keeps chassis_pivot strictly zeroed)
    const hullOffset = makeOffsetGroup(chassisPivot, 'hull_damage_offset', { rot: [0.03, 0, -0.045], pos: [0, 0, 0] });

    // Primary armored drone fuselage
    const hullCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.055 * S, 2, 2.45, 0.90));
    const hullCore = markNamedPart(makeMesh('drone_hull_core', hullCoreGeo, matArmor));
    hullCore.position.set(0, L.hullY, 0);
    hullOffset.add(hullCore);

    // Lower armored belly pan
    const bellyGeo = makeRoundedBox(L.hullW * 0.84, 0.11 * S, L.hullD * 0.86, 0.025 * S, 2, 2.5);
    const belly = makeMesh('drone_belly_pan', bellyGeo, matFrame);
    belly.position.set(0, L.hullY - L.hullH * 0.44, 0);
    hullOffset.add(belly);

    // Upper stepped deck plate (inset cleanly to prevent coplanar Z-fighting)
    const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.78, 0.08 * S, L.hullD * 0.76, 0.022 * S, 2, 2.5));
    const topDeck = markNamedPart(makeMesh('drone_top_deck', topDeckGeo, matFrame));
    topDeck.position.set(0, L.hullY + L.hullH * 0.50, -0.02 * S);
    hullOffset.add(topDeck);

    // Top-down hazard & unit ID stencil decal
    const matStencil = makeCanvasDecal('mat_drone_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252930';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 28, 0);
            ctx2d.lineTo(i * 64 - 8, 42);
            ctx2d.lineTo(i * 64 - 36, 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GUNNER-07', w * 0.5, 132, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('ROTOR-R FAULT', w * 0.5, 198, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.12 });
    mountSurfaceDecal('drone_top_stencil', topDeck, matStencil, [0.34 * S, 0.16 * S], {
        face: '+y', offsetUV: [0, 0.14 * S], surfaceOffset: 0.005 * S, parent: hullOffset
    });

    // Recessed front optical targeting bay
    const sensorBayGeo = makeRecessedPanel(0.32 * S, 0.19 * S, 0.09 * S, 0.032 * S, 0.042 * S, 0.012 * S, { upAxis: '+z' });
    const sensorBay = markNamedPart(makeMesh('drone_sensor_bay', sensorBayGeo, matFrame));
    sensorBay.position.set(0, L.hullY + 0.01 * S, L.hullD * 0.48);
    hullOffset.add(sensorBay);

    // Circular targeting optic housing + cracked glowing lens decal
    const opticBezelGeo = makeLatheProfile([
        [0, 0], [L.rLens * 1.16, 0], [L.rLens * 1.16, 0.04 * S],
        [L.rLens * 0.96, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(16, 12));
    opticBezelGeo.rotateX(Math.PI * 0.5);
    const opticBezel = makeMesh('drone_optic_bezel', opticBezelGeo, matSteel);
    opticBezel.position.set(0, L.hullY + 0.01 * S, L.hullD * 0.48);
    hullOffset.add(opticBezel);

    const matOpticDecal = makeCanvasDecal('mat_drone_optic_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.22); ctx2d.lineTo(w * 0.52, h * 0.48); ctx2d.lineTo(w * 0.78, h * 0.38);
        ctx2d.moveTo(w * 0.52, h * 0.48); ctx2d.lineTo(w * 0.44, h * 0.80);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('drone_optic_lens_decal', opticBezel, matOpticDecal, [L.rLens * 1.65, L.rLens * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: hullOffset
    });

    const lensDome = makeMesh('drone_optic_glass', new THREE.SphereGeometry(L.rLens * 0.78, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), matLens, false);
    lensDome.rotation.x = Math.PI * 0.5;
    lensDome.position.set(0, L.hullY + 0.01 * S, L.hullD * 0.48 + 0.062 * S);
    hullOffset.add(lensDome);

    // Back 3/4 detail: rear battery module, cooling fins, and twin exhaust nozzles
    const batteryPack = makeMesh('drone_rear_battery', makeRoundedBox(0.36 * S, 0.22 * S, 0.14 * S, 0.024 * S, 2, 2.5), matFrame);
    batteryPack.position.set(0, L.hullY + 0.02 * S, -L.hullD * 0.50);
    hullOffset.add(batteryPack);

    const finGeo = makeRoundedBox(0.28 * S, 0.022 * S, 0.045 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`drone_rear_fin_${i + 1}`, finGeo, matSteel);
        fin.position.set(0, L.hullY - 0.04 * S + i * 0.06 * S, -L.hullD * 0.58);
        hullOffset.add(fin);
    }
    finGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.072 * S, 0.04 * S], [0.054 * S, 0.11 * S], [0, 0.11 * S]
    ], lodSeg(12, 10));
    nozzleGeo.rotateX(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const nozzle = makeMesh(`drone_exhaust_${sx > 0 ? 'l' : 'r'}`, nozzleGeo, matCopper);
        nozzle.position.set(sx * 0.16 * S, L.hullY - 0.06 * S, -L.hullD * 0.48);
        hullOffset.add(nozzle);
    }
    nozzleGeo.dispose();

    // Chunky 1.5x corner rivets on hull top
    const rivetGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rivet = makeMesh(`drone_hull_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCopper);
            rivet.position.set(sx * (L.hullW * 0.34), L.hullY + L.hullH * 0.54, sz * (L.hullD * 0.32));
            hullOffset.add(rivet);
        }
    }
    rivetGeo.dispose();

    // ---- INTACT LEFT ROTOR BOOM (+X) & CONCENTRIC SPINNING ROTOR ----
    makeStrutBetween('drone_boom_l_upper', [0.26 * S, L.hullY + 0.07 * S, L.rotorZ], [L.rotorX - L.rDuct * 0.82, L.rotorY, L.rotorZ], [0.044 * S, 0.036 * S], matArmor, { embed: 0.028 * S, parent: hullOffset });
    makeStrutBetween('drone_boom_l_lower', [0.24 * S, L.hullY - 0.06 * S, L.rotorZ], [L.rotorX - L.rDuct * 0.82, L.rotorY - 0.04 * S, L.rotorZ], [0.032 * S, 0.026 * S], matFrame, { embed: 0.025 * S, parent: hullOffset });

    const ductGeo = makeLatheProfile([
        [L.rDuct * 0.88, -0.055 * S], [L.rDuct, -0.045 * S], [L.rDuct * 1.04, 0],
        [L.rDuct, 0.045 * S], [L.rDuct * 0.88, 0.055 * S], [L.rDuct * 0.88, -0.055 * S]
    ], lodSeg(22, 16));
    const ductL = markNamedPart(makeMesh('drone_rotor_duct_l', ductGeo, matArmor));
    ductL.position.set(L.rotorX, L.rotorY, L.rotorZ);
    hullOffset.add(ductL);
    ductGeo.dispose();

    // Static stator vanes bridging duct to central motor pod
    const statorGeo = makeRoundedBox(L.rDuct * 1.72, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.5);
    const stator1 = makeMesh('drone_stator_l_1', statorGeo, matFrame);
    stator1.position.set(L.rotorX, L.rotorY - 0.032 * S, L.rotorZ);
    const stator2 = makeMesh('drone_stator_l_2', statorGeo, matFrame);
    stator2.rotation.y = Math.PI * 0.5;
    stator2.position.set(L.rotorX, L.rotorY - 0.032 * S, L.rotorZ);
    hullOffset.add(stator1, stator2);
    statorGeo.dispose();

    // Concentric spinning rotor_pivot (all children centered at local [0, 0, 0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', hullOffset, [L.rotorX, L.rotorY + 0.012 * S, L.rotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rHub, -0.045 * S], [L.rHub, 0.025 * S],
        [L.rHub * 0.65, 0.065 * S], [0, 0.08 * S]
    ], lodSeg(14, 10));
    rotorPivot.add(makeMesh('drone_rotor_hub', hubGeo, matCopper));
    hubGeo.dispose();

    const bladeProfile = [
        [0.02 * S, -0.026 * S], [L.rRotor, -0.018 * S], [L.rRotor, 0.022 * S], [0.02 * S, 0.028 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladeProfile, 0.012 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 });
    for (let b = 0; b < L.rotorBlades; b++) {
        const ang = (b / L.rotorBlades) * Math.PI * 2;
        const blade = makeMesh(`drone_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.rotation.y = ang;
        blade.rotation.x = 0.22;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // ---- BROKEN RIGHT ROTOR BOOM (-X, SNAPPED & DROOPING) ----
    makeStrutBetween('drone_boom_r_stub', [-0.26 * S, L.hullY + 0.05 * S, L.rotorZ], [-0.46 * S, L.hullY - 0.02 * S, L.rotorZ + 0.02 * S], [0.044 * S, 0.034 * S], matArmor, { embed: 0.028 * S, parent: hullOffset });
    const fractureCollar = markNamedPart(makeMesh('drone_boom_r_fracture', makeRoundedBox(0.11 * S, 0.095 * S, 0.11 * S, 0.018 * S, 1, 2.2), matFrame));
    fractureCollar.position.set(-0.47 * S, L.hullY - 0.025 * S, L.rotorZ + 0.02 * S);
    fractureCollar.rotation.set(0.18, 0.12, 0.36);
    hullOffset.add(fractureCollar);

    // Bent, half-sheared motor pod hanging from snapped right boom
    makeStrutBetween('drone_broken_hang_strut', [-0.47 * S, L.hullY - 0.03 * S, L.rotorZ + 0.02 * S], [-0.56 * S, L.hullY - 0.18 * S, L.rotorZ + 0.06 * S], [0.022 * S, 0.018 * S], matSteel, { embed: 0.02 * S, parent: hullOffset });
    const brokenPod = makeMesh('drone_broken_motor_pod', makeLatheProfile([
        [0, -0.05 * S], [0.068 * S, -0.05 * S], [0.072 * S, 0.04 * S], [0.048 * S, 0.065 * S], [0, 0.065 * S]
    ], 12), matCopper);
    brokenPod.position.set(-0.56 * S, L.hullY - 0.19 * S, L.rotorZ + 0.06 * S);
    brokenPod.rotation.set(0.32, 0.15, 0.72);
    hullOffset.add(brokenPod);

    // Cracked half-duct arc attached to broken pod
    const brokenArcGeo = new THREE.TorusGeometry(0.15 * S, 0.022 * S, 8, 14, Math.PI * 1.15);
    const brokenArc = makeMesh('drone_broken_duct_arc', brokenArcGeo, matArmor);
    brokenArc.position.set(-0.56 * S, L.hullY - 0.19 * S, L.rotorZ + 0.06 * S);
    brokenArc.rotation.set(Math.PI * 0.45, 0.25, 0.65);
    hullOffset.add(brokenArc);
    brokenArcGeo.dispose();

    // Dangling frayed copper conduits from broken right boom & rear battery
    const cable1Geo = makeTaperedTube([
        [-0.45 * S, L.hullY - 0.03 * S, L.rotorZ + 0.01 * S],
        [-0.54 * S, L.hullY - 0.14 * S, L.rotorZ - 0.06 * S],
        [-0.49 * S, L.hullY - 0.28 * S, L.rotorZ - 0.03 * S]
    ], [0.014 * S, 0.012 * S, 0.008 * S], 10, 6);
    hullOffset.add(makeMesh('drone_frayed_cable_1', cable1Geo, matCopper));
    cable1Geo.dispose();

    const cable2Geo = makeTaperedTube([
        [-0.14 * S, L.hullY - 0.02 * S, -L.hullD * 0.48],
        [-0.32 * S, L.hullY - 0.12 * S, -L.hullD * 0.36],
        [-0.46 * S, L.hullY - 0.05 * S, L.rotorZ]
    ], [0.014 * S, 0.013 * S, 0.011 * S], 10, 6);
    hullOffset.add(makeMesh('drone_rear_conduit', cable2Geo, matRubber));
    cable2Geo.dispose();

    // ---- OPTIONAL STRUCTURE 1: BALLISTIC ARMOR SHIELD & AMMO DRUM ----
    if (L.hasArmorShield) {
        const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.22 * S, 0.46 * S, 0.016 * S, 2, 2.5));
        const plateL = markNamedPart(makeMesh('drone_side_armor_l', sidePlateGeo, matArmor));
        plateL.position.set(L.hullW * 0.51, L.hullY + 0.01 * S, 0.04 * S);
        plateL.rotation.z = -0.14;
        hullOffset.add(plateL);

        const plateR = makeMesh('drone_side_armor_r', sidePlateGeo, matArmor);
        plateR.position.set(-L.hullW * 0.49, L.hullY - 0.03 * S, 0.08 * S);
        plateR.rotation.set(0.12, -0.06, 0.24);
        hullOffset.add(plateR);
        sidePlateGeo.dispose();

        // Front chin bumper guard
        const chinGuard = makeMesh('drone_chin_bumper', makeRoundedBox(0.38 * S, 0.065 * S, 0.09 * S, 0.016 * S, 1, 2.5), matSteel);
        chinGuard.position.set(0, L.hullY - 0.14 * S, L.hullD * 0.47);
        hullOffset.add(chinGuard);
    }

    // ---- OPTIONAL STRUCTURE 2: EXPOSED SPARK CORE & WARNING BEACON ----
    if (L.hasSparkCore) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', hullOffset, [-0.36 * S, L.hullY + 0.06 * S, -0.10 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const coreCellGeo = makeLatheProfile([
            [0, -0.065 * S], [0.055 * S, -0.055 * S], [0.065 * S, 0], [0.055 * S, 0.055 * S], [0, 0.065 * S]
        ], 10);
        corePivot.add(makeMesh('drone_exposed_core_cell', coreCellGeo, matGlow, false));
        coreCellGeo.dispose();

        const sparkGeo = makeLightningBoltGeo([0, 0.04 * S, 0], [-0.14 * S, -0.08 * S, 0.11 * S], {
            segments: 7, jaggedness: 0.032 * S, radius: 0.008 * S, branches: 1, seed: 42
        });
        corePivot.add(makeMesh('drone_spark_arc', sparkGeo, matGlow, false));
        sparkGeo.dispose();

        // Rear-left distress beacon (kept below turret sweep plane)
        const beaconBase = makeMesh('drone_beacon_base', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.032 * S], [0, 0.032 * S]], 10), matFrame);
        beaconBase.position.set(0.20 * S, L.hullY + L.hullH * 0.56, -0.22 * S);
        const beaconBulb = makeMesh('drone_distress_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
        beaconBulb.position.set(0.20 * S, L.hullY + L.hullH * 0.56 + 0.042 * S, -0.22 * S);
        hullOffset.add(beaconBase, beaconBulb);
    }

    // ---- DORSAL GUNNER TURRET (ELEVATED ABOVE ALL ROTOR & HULL SWEEPS) ----
    const slewPedestalGeo = makeLatheProfile([
        [0, 0], [L.rTurret * 1.15, 0], [L.rTurret * 1.05, 0.07 * S],
        [L.rTurret * 0.92, 0.13 * S], [0, 0.13 * S]
    ], lodSeg(18, 12));
    const slewPedestal = markNamedPart(makeMesh('drone_turret_pedestal', slewPedestalGeo, matFrame));
    slewPedestal.position.set(0, L.turretY - 0.13 * S, L.turretZ);
    hullOffset.add(slewPedestal);
    slewPedestalGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', hullOffset, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.17 * S, 0.30 * S, 0.032 * S, 2, 2.5));
    const turretBody = markNamedPart(makeMesh('drone_turret_housing', turretBodyGeo, matArmor));
    turretBody.position.set(0, 0.085 * S, -0.02 * S);
    turretYaw.add(turretBody);

    // Side trunnion cheeks
    const cheekGeo = makeRoundedBox(0.042 * S, 0.14 * S, 0.16 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`drone_turret_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sx * 0.155 * S, 0.095 * S, 0.04 * S);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    if (L.hasArmorShield) {
        const gunShieldGeo = makeRoundedBox(0.32 * S, 0.16 * S, 0.036 * S, 0.010 * S, 1, 2.5);
        const gunShield = makeMesh('drone_turret_shield', gunShieldGeo, matArmor);
        gunShield.position.set(0, 0.12 * S, 0.15 * S);
        gunShield.rotation.x = -0.22;
        turretYaw.add(gunShield);

        const ammoDrumGeo = makeLatheProfile([[0, -0.055 * S], [0.075 * S, -0.055 * S], [0.075 * S, 0.055 * S], [0, 0.055 * S]], 12);
        ammoDrumGeo.rotateZ(Math.PI * 0.5);
        const ammoDrum = makeMesh('drone_ammo_drum', ammoDrumGeo, matCopper);
        ammoDrum.position.set(0.20 * S, 0.08 * S, -0.03 * S);
        turretYaw.add(ammoDrum);
        ammoDrumGeo.dispose();
    }

    // Barrel pitch pivot & prismatic recoil slide
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.105 * S, 0.12 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 12] }
    }));

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Twin gunner barrels (right barrel slightly canted/damaged with heat shroud)
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.35, 0], [L.rBarrel * 1.35, 0.09 * S],
        [L.rBarrel, 0.11 * S], [L.rBarrel, L.barrelLen * 0.86],
        [L.rBarrel * 1.28, L.barrelLen * 0.88], [L.rBarrel * 1.28, L.barrelLen], [0, L.barrelLen]
    ], lodSeg(12, 10));
    barrelGeo.rotateX(Math.PI * 0.5);

    const barrelL = markNamedPart(makeMesh('drone_gun_barrel_l', barrelGeo, matSteel));
    barrelL.position.set(0.058 * S, 0, 0);
    const barrelR = makeMesh('drone_gun_barrel_r', barrelGeo, matSteel);
    barrelR.position.set(-0.058 * S, -0.006 * S, 0);
    barrelR.rotation.set(0.05, -0.04, 0);
    recoilPivot.add(barrelL, barrelR);
    barrelGeo.dispose();

    const clampRing = makeMesh('drone_barrel_clamp', makeRoundedBox(0.175 * S, 0.068 * S, 0.055 * S, 0.014 * S, 1, 2.5), matFrame);
    clampRing.position.set(0, 0, 0.18 * S);
    recoilPivot.add(clampRing);

    // ---- SOCKETS & COLLIDERS ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', chassisPivot, [0, L.hullY + 0.02 * S, -L.hullD * 0.60], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', chassisPivot, [0.16 * S, L.hullY - 0.06 * S, -L.hullD * 0.60], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_drone_hull', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_drone_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
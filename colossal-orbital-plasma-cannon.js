// Asset: colossal_orbital_plasma_cannon | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Author: Gemini Enterprise Asset Compiler

export const meta = {
    id: 'colossal_orbital_plasma_cannon',
    name: 'Colossal Orbital Plasma Cannon',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_weapon', 'energy_generator'],
    sceneTags: ['cannon', 'plasma', 'space', 'orbital', 'turret', 'artillery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'deep_space', options: ['deep_space', 'solar_flare', 'un_defense'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        reactorRings: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasDeflectorShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Colossal Dreadnought Core', values: { colorway: 'deep_space', accentColor: '', reactorRings: 3, hasDeflectorShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tactical Planetary Battery', values: { colorway: 'un_defense', accentColor: '', reactorRings: 2, hasDeflectorShield: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Star-Eradicator Configuration', values: { colorway: 'solar_flare', accentColor: '', reactorRings: 5, hasDeflectorShield: true, nightMode: true, scale: 1.3 } },
        night_or_state: { label: 'Midnight Orbital Defense Active', values: { colorway: 'deep_space', accentColor: '#00E5FF', reactorRings: 4, hasDeflectorShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Void Cannon', values: { colorway: 'un_defense', accentColor: '#FF3B6B', reactorRings: 3, hasDeflectorShield: true, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['golden_spider_mech', 'golden_patrol_cruiser', 'golden_steam_turbine_gear', 'golden_road_track'],
    trademarkNotice: 'OpenPoly3D Standard License'
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset, buildTelescopingPiston
    } = K;

    // Parse options with fallback bounds
    const colorway = pick(options.colorway, ['deep_space', 'solar_flare', 'un_defense'], 'deep_space');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const reactorRings = clampInt(options.reactorRings, 2, 5, 3);
    const hasDeflectorShield = options.hasDeflectorShield !== undefined ? Boolean(options.hasDeflectorShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, reactorRings, hasDeflectorShield, nightMode, scale: S });

    // Design palettes matching space_pack aesthetics
    const PALETTES = {
        deep_space: { armor: '#2E333B', trim: '#525964', tech: '#B8C4D0', base: '#1C1F24', coreGlow: '#00E5FF' },
        solar_flare: { armor: '#3E2A20', trim: '#6B4C35', tech: '#D4A24C', base: '#25201C', coreGlow: '#FF9E2C' },
        un_defense: { armor: '#3B4A5A', trim: '#55697F', tech: '#E2E7EC', base: '#1F262F', coreGlow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.deep_space;
    const glowHex = resolveHex(accentColor, pal.coreGlow);

    // Compute strict scaling and layouts
    const L = strictLayout({
        S,
        baseW: 2.8 * S, baseH: 0.35 * S, baseD: 2.8 * S,
        turretYawY: 0.35 * S, trunnionY: 1.15 * S, trunnionW: 1.4 * S,
        barrelLen: 2.6 * S, rBarrel: 0.28 * S, rRings: 0.48 * S
    });

    // Semantic Material Config
    const matArmor = makeMat('mat_cannon_armor', 'primary_surface', { color: pal.armor, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.88, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_cannon_trim', 'secondary_trim', { color: pal.trim, roughness: 0.32, metalness: 0.58, hdrMetalness: 0.90 });
    const matTech = makeMat('mat_cannon_tech', 'metal_hardware', { color: pal.tech, roughness: 0.20, metalness: 0.60, hdrMetalness: 0.95 });
    const matBase = makeMat('mat_cannon_base', 'stone_mineral', { color: pal.base, roughness: 0.90, metalness: 0.05 });
    const matGlow = makeMat('mat_cannon_plasma_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.5 : 0.4,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.4, nightEmissive: glowHex, nightEmissiveIntensity: 2.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.deep_space;
        const g = rHex(applied.accentColor, p.coreGlow);
        if (matByName.mat_cannon_armor) matByName.mat_cannon_armor.color.set(p.armor);
        if (matByName.mat_cannon_trim) matByName.mat_cannon_trim.color.set(p.trim);
        if (matByName.mat_cannon_tech) matByName.mat_cannon_tech.color.set(p.tech);
        if (matByName.mat_cannon_plasma_glow) {
            matByName.mat_cannon_plasma_glow.color.set(g);
            setDayEmissive(matByName.mat_cannon_plasma_glow, g, 0.40);
            setNightEmissive(matByName.mat_cannon_plasma_glow, g, 2.50);
        }
    });

    // 1. Foundation Base (Static Diorama Plinth Base)
    const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.08 * S, 3, { smoothness: 2.2 });
    const foundation = markNamedPart(makeMesh('cannon_base_plinth', baseGeo, matBase));
    foundation.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(foundation);
    baseGeo.dispose();

    // Base details & cooling vents (preventing coplanar overlaps)
    const ventGeo = makeRoundedBox(0.48 * S, 0.06 * S, 0.08 * S, 0.01 * S, 1, 2.0);
    for (let r = 0; r < 4; r++) {
        const angle = (r * Math.PI) / 2;
        const ventGroup = makeOffsetGroup(foundation, `vent_bracket_${r}`, { rot: [0, angle, 0], pos: [0, 0, 0] });
        const vent = makeMesh(`base_vent_${r}`, ventGeo, matTrim);
        vent.position.set(0, 0.08 * S, L.baseW * 0.45);
        ventGroup.add(vent);
    }
    ventGeo.dispose();

    // 2. Turret Slew Ring and Carriage (Rotary Mechanism - Yaw)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretYawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const carriageBaseGeo = makeLatheProfile([[0, 0], [L.trunnionW * 0.8, 0], [L.trunnionW * 0.8, 0.15 * S], [L.trunnionW * 0.65, 0.3 * S], [0, 0.3 * S]], 16);
    const carriageBase = makeMesh('cannon_carriage_base', bakeConvexEdgeHighlight(carriageBaseGeo), matArmor);
    turretYawPivot.add(carriageBase);
    carriageBaseGeo.dispose();

    // Slew ring gearing visible trim
    const gearRingGeo = makeLatheProfile([[L.trunnionW * 0.72, -0.06 * S], [L.trunnionW * 0.78, -0.06 * S], [L.trunnionW * 0.78, 0], [L.trunnionW * 0.72, 0]], 24);
    const gearRing = makeMesh('cannon_slew_gearing', gearRingGeo, matTech);
    turretYawPivot.add(gearRing);
    gearRingGeo.dispose();

    // Trunnion Support Cheeks (Heavy mount for weapon elevation)
    const cheekW = 0.28 * S;
    const cheekH = 1.1 * S;
    const cheekD = 0.8 * S;
    const cheekGeo = makeRoundedBox(cheekW, cheekH, cheekD, 0.05 * S, 2, { taper: 0.8, taperAnchor: 'bottom' });
    
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`cannon_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(cheekGeo), matArmor);
        cheek.position.set(sgn * (L.trunnionW * 0.5), cheekH * 0.5 + 0.15 * S, -0.1 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    // UI Decal: Pressure Gauge and Warnings on the right cheek
    const matUiGauges = makeCanvasDecal('mat_reactor_hud', (ctx, w, h) => {
        ctx.fillStyle = '#10141C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A3644';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        
        // Hazard Stripes
        ctx.fillStyle = '#FF9E2C';
        for (let i = 0; i < w; i += 40) {
            ctx.beginPath();
            ctx.moveTo(i, 0); ctx.lineTo(i + 20, 0); ctx.lineTo(i, 40); ctx.lineTo(i - 20, 40);
            ctx.fill();
        }
        
        // Circular gauge
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.55, w * 0.32, 0.75 * Math.PI, 2.25 * Math.PI);
        ctx.stroke();
        
        // Dial needle
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.55);
        ctx.lineTo(w * 0.72, h * 0.36);
        ctx.stroke();

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('PLASMA REACTION RATE', w * 0.5, h * 0.88, w * 0.8);
    }, { width: 256, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.3, nightEmissive: glowHex, nightEmissiveIntensity: 1.5 });

    // Mount decals securely on trunnion outer side
    const lCheekMesh = turretYawPivot.getObjectByName('cannon_trunnion_cheek_l');
    if (lCheekMesh) {
        mountSurfaceDecal('reactor_telemetry_gauge', lCheekMesh, matUiGauges, [0.38 * S, 0.38 * S], {
            face: '+x', offsetUV: [0.1 * S, 0.15 * S], surfaceOffset: 0.006 * S, parent: turretYawPivot
        });
    }

    // 3. Elevation Cradle & Recoil Housing (Elevation - Pitch)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionY, -0.1 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 60] }
    }));

    const receiverGeo = makeRoundedBox(0.68 * S, 0.68 * S, 1.4 * S, 0.06 * S, 2, { smoothness: 2.15 });
    const receiver = makeMesh('cannon_receiver_block', bakeConvexEdgeHighlight(receiverGeo), matArmor);
    receiver.position.set(0, 0, -0.2 * S);
    barrelPitchPivot.add(receiver);
    receiverGeo.dispose();

    // Heavy pivot shaft pins
    const pinGeo = makeLatheProfile([[0, -0.12 * S], [L.trunnionW * 0.15, -0.12 * S], [L.trunnionW * 0.15, 0.12 * S], [0, 0.12 * S]], 12);
    pinGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pin = makeMesh(`cannon_trunnion_pin_${sgn > 0 ? 'l' : 'r'}`, pinGeo, matTech);
        pin.position.set(sgn * (L.trunnionW * 0.48), 0, 0);
        barrelPitchPivot.add(pin);
    }
    pinGeo.dispose();

    // 4. Recoil Barrel Assembly (Linear Prismatic Action)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.4 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.48 * S, 0] }
    }));

    // Plasma Accelerator Barrel
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel, 0], [L.rBarrel, 0.18 * S], [0.22 * S, 0.22 * S],
        [0.22 * S, L.barrelLen - 0.3 * S], [0.26 * S, L.barrelLen - 0.2 * S],
        [0.26 * S, L.barrelLen], [0.22 * S, L.barrelLen], [0, L.barrelLen]
    ], 16);
    barrelGeo.rotateX(-Math.PI * 0.5); // Orient forward (+Z)
    const primaryBarrel = makeMesh('cannon_accelerator_barrel', bakeConvexEdgeHighlight(barrelGeo), matArmor);
    recoilPivot.add(primaryBarrel);
    barrelGeo.dispose();

    // Muzzle Corona Expander (Focusing nozzle tip)
    const muzzleGeo = makeLatheProfile([
        [0.21 * S, 0], [0.32 * S, 0], [0.35 * S, 0.12 * S], [0.24 * S, 0.15 * S], [0.21 * S, 0.15 * S]
    ], 16);
    muzzleGeo.rotateX(-Math.PI * 0.5);
    const muzzle = makeMesh('cannon_muzzle_corona', muzzleGeo, matTech);
    muzzle.position.set(0, 0, L.barrelLen);
    recoilPivot.add(muzzle);
    muzzleGeo.dispose();

    // Linear magnetic containment rails (Tertiary detailing)
    const railGeo = makeRoundedBox(0.06 * S, 0.04 * S, L.barrelLen * 0.65, 0.008 * S, 1, 2.0);
    for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const railOffset = makeOffsetGroup(recoilPivot, `rail_bracket_${i}`, { rot: [0, 0, angle], pos: [0, 0, 0] });
        const rail = makeMesh(`barrel_mag_rail_${i}`, railGeo, matTrim);
        rail.position.set(0, L.rBarrel + 0.015 * S, L.barrelLen * 0.4);
        railOffset.add(rail);
    }
    railGeo.dispose();

    // 5. Active Magnetic Fusion Accelerator (Continuous Spin Rotor)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', recoilPivot, [0, 0, L.barrelLen * 0.45], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Generate stacked magnetic compression rings
    const compressionRingGeo = makeLatheProfile([
        [L.rRings * 0.75, -0.06 * S], [L.rRings, -0.04 * S], [L.rRings, 0.04 * S], [L.rRings * 0.75, 0.06 * S]
    ], 18);
    compressionRingGeo.rotateX(-Math.PI * 0.5);

    const ringSpacing = 0.35 * S;
    const ringsCenterOffset = -((reactorRings - 1) * ringSpacing) * 0.5;

    for (let r = 0; r < reactorRings; r++) {
        const ringZ = ringsCenterOffset + (r * ringSpacing);
        
        // Outer mechanical ring
        const ring = makeMesh(`mag_compression_ring_${r}`, compressionRingGeo, matTrim);
        ring.position.set(0, 0, ringZ);
        rotorPivot.add(ring);

        // Core magnetic glowing coils embedded in each ring
        const coilGeo = new THREE.TorusGeometry(L.rRings * 0.84, 0.04 * S, 8, 16);
        const coil = makeMesh(`mag_induction_coil_${r}`, coilGeo, matGlow);
        coil.position.set(0, 0, ringZ);
        rotorPivot.add(coil);
        coilGeo.dispose();
    }
    compressionRingGeo.dispose();

    // Glowing main fusion conduit inside the barrel core (vfx_origin parent)
    const conduitGeo = new THREE.CylinderGeometry(L.rBarrel * 0.45, L.rBarrel * 0.45, L.barrelLen * 0.55, 12, 1);
    conduitGeo.rotateX(Math.PI * 0.5);
    const fusionCoreConduit = makeMesh('cannon_core_plasma_conduit', conduitGeo, matGlow);
    fusionCoreConduit.position.set(0, 0, L.barrelLen * 0.45);
    recoilPivot.add(fusionCoreConduit);
    conduitGeo.dispose();

    // 6. Optional Deflector Shield Projector Array
    if (hasDeflectorShield) {
        const shieldArmGeo = makeTaperedTube([[0, 0, 0], [0, 0.4 * S, -0.2 * S]], [0.06 * S, 0.04 * S], 4, 6, { profile: 'rect' });
        const emitterGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.12 * S, 0.03 * S], [0.08 * S, 0.05 * S], [0, 0.05 * S]], 10);
        emitterGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const sideStr = sgn > 0 ? 'l' : 'r';
            const arm = makeMesh(`shield_generator_arm_${sideStr}`, shieldArmGeo, matTrim);
            arm.position.set(sgn * (L.trunnionW * 0.42), L.trunnionY + 0.45 * S, -0.5 * S);
            turretYawPivot.add(arm);

            const emitter = makeMesh(`shield_deflector_emitter_${sideStr}`, emitterGeo, matTech);
            emitter.position.set(sgn * (L.trunnionW * 0.42), L.trunnionY + 0.85 * S, -0.7 * S);
            turretYawPivot.add(emitter);

            const lens = makeMesh(`shield_focus_core_${sideStr}`, new THREE.SphereGeometry(0.045 * S, 8, 6), matGlow);
            lens.position.set(sgn * (L.trunnionW * 0.42), L.trunnionY + 0.90 * S, -0.7 * S);
            turretYawPivot.add(lens);
        }
        shieldArmGeo.dispose();
        emitterGeo.dispose();
    }

    // 7. Heavy Kinetic Hydraulic Elevation Pistons
    const localPistonCheek = new THREE.Vector3(0, 0.28 * S, -0.15 * S);
    const localPistonRec = new THREE.Vector3(0, -0.18 * S, -0.38 * S);

    buildTelescopingPiston('cannon_elevation_piston', 
        carriageBase, localPistonCheek, 
        receiver, localPistonRec, 
        [0.05 * S, 0.03 * S], 
        { cylinder: matArmor, rod: matTech, primary: matTrim }, 
        { maxStrokeRatio: 1.8 }
    );

    // Dynamic Sockets for particle FX & docking pipes
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.16 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'projectile'] });
    addSocket('power_grid_port_a', carriageBase, [-L.trunnionW * 0.65, 0.12 * S, 0.1 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('power_grid_port_b', carriageBase, [L.trunnionW * 0.65, 0.12 * S, 0.1 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    // Colliders for Rapier/PhysX and layout engines
    addAutoCollider(animGroup, { name: 'col_orbital_cannon_foundation', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
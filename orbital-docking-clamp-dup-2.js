// Asset: orbital_docking_clamp | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Orbital spacecraft docking collar with counter-rotating capture rings, articulated clamp jaws & telescoping pistons.

export const meta = {
    id: 'orbital_docking_clamp',
    name: 'Orbital Docking Clamp',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'docking_clamp'],
    sceneTags: ['orbital', 'docking', 'clamp', 'space', 'station', 'machinery', 'scifi', 'airlock'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_amber', 'deep_void_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        clampOpen: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        hasUmbilicalModule: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'ISS Orbital White',
            values: { colorway: 'orbital_white', accentColor: '', clampCount: 4, clampOpen: 0.25, hasUmbilicalModule: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 3-Jaw Dock',
            values: { colorway: 'industrial_amber', accentColor: '', clampCount: 3, clampOpen: 0.0, hasUmbilicalModule: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Jaw Station Collar',
            values: { colorway: 'deep_void_navy', accentColor: '', clampCount: 6, clampOpen: 0.65, hasUmbilicalModule: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Docking Active',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', clampCount: 4, clampOpen: 0.5, hasUmbilicalModule: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open 5-Jaw Cargo Ring',
            values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', clampCount: 5, clampOpen: 0.85, hasUmbilicalModule: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cryo_fuel_transfer_manifold', 'orbital_solar_gimbal_array', 'airlock_pressure_bulkhead', 'zero_g_cargo_tug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_amber', 'deep_void_navy'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampCount = clampInt(options.clampCount, 3, 6, 4);
    const clampOpen = clamp(options.clampOpen, 0.0, 1.0, 0.25);
    const hasUmbilicalModule = options.hasUmbilicalModule !== undefined ? Boolean(options.hasUmbilicalModule) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clampCount, clampOpen, hasUmbilicalModule, nightMode, scale: S });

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
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', gear: '#B8C4D0', trim: '#D4A24C', base: '#252932', glow: '#00E5FF' },
        industrial_amber: { hull: '#D8963C', frame: '#353C46', gear: '#B8C4D0', trim: '#525964', base: '#22262E', glow: '#FF9E2C' },
        deep_void_navy: { hull: '#2F4668', frame: '#2E3440', gear: '#D4A24C', trim: '#8FA4BC', base: '#1E222B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clampCount,
        clampOpen,
        hasUmbilicalModule,
        baseW: 1.66 * S,
        baseH: 0.18 * S,
        baseD: 1.26 * S,
        axleY: 0.98 * S,
        drumZ: -0.20 * S,
        drumLen: 0.74 * S,
        rDrum: 0.54 * S,
        collarZ: 0.24 * S,
        ringDepth: 0.14 * S,
        rRingOuter: 0.60 * S,
        rRingInner: 0.41 * S,
        rInnerRing: 0.43 * S,
        rHatch: 0.34 * S,
        rJawMount: 0.63 * S,
        jawRingZ: 0.25 * S,
        rFlange: 0.14 * S
    });

    const matHull = makeMat('mat_dock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_dock_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matGear = makeMat('mat_dock_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matTrim = makeMat('mat_dock_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_dock_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBase = makeMat('mat_dock_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_dock_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHatchDecal = makeCanvasDecal('mat_dock_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.27, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.5); ctx2d.lineTo(w * 0.36, h * 0.5);
        ctx2d.moveTo(w * 0.64, h * 0.5); ctx2d.lineTo(w * 0.84, h * 0.5);
        ctx2d.moveTo(w * 0.5, h * 0.16); ctx2d.lineTo(w * 0.5, h * 0.36);
        ctx2d.moveTo(w * 0.5, h * 0.64); ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('IDSS-04', w * 0.5, h * 0.31, w * 0.48);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('LOCK RING', w * 0.5, h * 0.74, w * 0.48);
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matRearStencil = makeCanvasDecal('mat_dock_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 + 8, 36);
            ctx2d.lineTo(i * 64 - 24, 36);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 48, w - 36, h - 66);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PORT A-04', w * 0.5, h * 0.58, w - 72);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PRESSURIZED AIRLOCK', w * 0.5, h * 0.80, w - 72);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.12 });

    const matGaugeDecal = makeCanvasDecal('mat_dock_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.8, Math.PI * 1.65);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 1.65, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.75, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kPa', w * 0.5, h * 0.78, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_hull) matByName.mat_dock_hull.color.set(p.hull);
        if (matByName.mat_dock_frame) matByName.mat_dock_frame.color.set(p.frame);
        if (matByName.mat_dock_gear) matByName.mat_dock_gear.color.set(p.gear);
        if (matByName.mat_dock_trim) matByName.mat_dock_trim.color.set(p.trim);
        if (matByName.mat_dock_base) matByName.mat_dock_base.color.set(p.base);
        if (matByName.mat_dock_beacon) {
            matByName.mat_dock_beacon.color.set(g);
            setDayEmissive(matByName.mat_dock_beacon, g, 0.35);
            setNightEmissive(matByName.mat_dock_beacon, g, 1.55);
        }
        if (matByName.mat_dock_hatch_decal) {
            setDayEmissive(matByName.mat_dock_hatch_decal, g, 0.20);
            setNightEmissive(matByName.mat_dock_hatch_decal, g, 1.05);
        }
        if (matByName.mat_dock_gauge_decal) {
            setDayEmissive(matByName.mat_dock_gauge_decal, g, 0.22);
            setNightEmissive(matByName.mat_dock_gauge_decal, g, 1.15);
        }
    });

    // 1. Heavy Deck Plinth & Anchor Frame
    const baseSlab = markNamedPart(makeMesh('dock_deck_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.45), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, -0.06 * S);
    animGroup.add(baseSlab);

    const basePlate = makeMesh('dock_base_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.88, 0.045 * S, L.baseD * 0.82, 0.015 * S, 2, 2.5)), matFrame);
    basePlate.position.set(0, L.baseH + 0.018 * S, -0.10 * S);
    animGroup.add(basePlate);

    const anchorLugGeo = makeRoundedBox(0.14 * S, 0.055 * S, 0.14 * S, 0.012 * S, 1, 2.5);
    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lug = makeMesh(`dock_anchor_lug_${tag}`, anchorLugGeo, matFrame);
            lug.position.set(sx * (L.baseW * 0.43), L.baseH + 0.016 * S, -0.06 * S + sz * (L.baseD * 0.41));
            const bolt = makeMesh(`dock_anchor_bolt_${tag}`, anchorBoltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.040 * S, -0.06 * S + sz * (L.baseD * 0.41));
            animGroup.add(lug, bolt);
        }
    }
    anchorLugGeo.dispose();
    anchorBoltGeo.dispose();

    // Twin A-frame cradle stanchions & rear structural buttresses
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.68 * S, 0.36 * S, 0.028 * S, 2, 2.5, 0.86));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leg = markNamedPart(makeMesh(`dock_cradle_stanchion_${tag}`, stanchionGeo, matFrame));
        leg.position.set(sgn * 0.42 * S, L.baseH + 0.34 * S, L.drumZ);
        leg.rotation.z = sgn * 0.14;
        animGroup.add(leg);

        makeStrutBetween(
            `dock_rear_buttress_${tag}`,
            [sgn * 0.56 * S, L.baseH + 0.03 * S, L.drumZ - 0.36 * S],
            [sgn * 0.38 * S, L.axleY - 0.10 * S, L.drumZ - 0.24 * S],
            [0.042 * S, 0.034 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    stanchionGeo.dispose();

    // 2. Pressurized Transfer Tunnel Drum & Rear Bulkhead (Back-3/4 Polish)
    const drumHalfL = L.drumLen * 0.5;
    const drumProfile = [
        [0, -drumHalfL],
        [L.rDrum * 0.86, -drumHalfL],
        [L.rDrum * 0.96, -drumHalfL + 0.05 * S],
        [L.rDrum, -drumHalfL + 0.10 * S],
        [L.rDrum, drumHalfL - 0.06 * S],
        [L.rDrum * 1.05, drumHalfL - 0.03 * S],
        [L.rDrum * 1.05, drumHalfL],
        [0, drumHalfL]
    ];
    const drumGeo = makeLatheProfile(drumProfile, 24);
    drumGeo.rotateX(Math.PI * 0.5);
    const drumMesh = markNamedPart(makeMesh('dock_pressure_drum', drumGeo, matHull));
    drumMesh.position.set(0, L.axleY, L.drumZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    // Circumferential stiffening ribs around drum
    const ribGeo = new THREE.TorusGeometry(L.rDrum + 0.012 * S, 0.028 * S, 8, 24);
    for (const [idx, zOff] of [-0.18 * S, 0.08 * S].entries()) {
        const rib = makeMesh(`dock_drum_rib_${idx + 1}`, ribGeo, matFrame);
        rib.position.set(0, L.axleY, L.drumZ + zOff);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Recessed Front Airlock Hatch & Circular Alignment Decal
    const hatchBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rHatch + 0.04 * S, 0],
        [L.rHatch + 0.04 * S, 0.055 * S],
        [L.rHatch, 0.065 * S],
        [0, 0.065 * S]
    ], 24);
    hatchBezelGeo.rotateX(Math.PI * 0.5);
    const hatchCap = markNamedPart(makeMesh('dock_airlock_hatch', hatchBezelGeo, matFrame));
    hatchCap.position.set(0, L.axleY, L.drumZ + drumHalfL - 0.015 * S);
    animGroup.add(hatchCap);
    hatchBezelGeo.dispose();

    mountSurfaceDecal('dock_hatch_target_decal', hatchCap, matHatchDecal, [L.rHatch * 1.76, L.rHatch * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Maintenance Hatch Panel + Stencil + Radiator Fins
    const rearPanel = markNamedPart(makeMesh('dock_rear_bulkhead', makeRecessedPanel(0.64 * S, 0.40 * S, 0.08 * S, 0.045 * S, 0.025 * S, 0.012 * S, { upAxis: '-z' }), matFrame));
    rearPanel.position.set(0, L.axleY + 0.04 * S, L.drumZ - drumHalfL - 0.02 * S);
    animGroup.add(rearPanel);

    mountSurfaceDecal('dock_rear_hazard_decal', rearPanel, matRearStencil, [0.48 * S, 0.24 * S], {
        face: '-z', surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.025 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(0.56 * S, 0.028 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`dock_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.axleY - 0.22 * S - f * 0.068 * S, L.drumZ - drumHalfL - 0.03 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Twin Cryo-Pipe Flanges (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange * 1.25, 0],
        [L.rFlange * 1.25, 0.045 * S],
        [L.rFlange * 0.92, 0.045 * S],
        [L.rFlange * 0.92, 0.22 * S],
        [L.rFlange * 1.18, 0.22 * S],
        [L.rFlange * 1.18, 0.26 * S],
        [0, 0.26 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flange = markNamedPart(makeMesh(`dock_pipe_flange_${tag}`, flangeGeo, matFrame));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.rDrum - 0.02 * S), L.axleY, L.drumZ);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // 3. Dorsal Optical Alignment Sensor Pod & Strobe Bar (Top-Down Polish)
    const dorsalPod = markNamedPart(makeMesh('dock_dorsal_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.32 * S, 0.028 * S, 2, 2.45)), matHull));
    dorsalPod.position.set(0, L.axleY + L.rDrum + 0.05 * S, L.drumZ + 0.06 * S);
    animGroup.add(dorsalPod);

    const lensBezelGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.052 * S, 0.05 * S], [0, 0.05 * S]], 14);
    lensBezelGeo.rotateX(Math.PI * 0.5);
    const lensBezel = makeMesh('dock_optical_bezel', lensBezelGeo, matFrame);
    lensBezel.position.set(0, L.axleY + L.rDrum + 0.055 * S, L.drumZ + 0.20 * S);
    const lensGlass = makeMesh('dock_optical_lens', new THREE.SphereGeometry(0.048 * S, 12, 8), matGlass, false);
    lensGlass.position.set(0, L.axleY + L.rDrum + 0.055 * S, L.drumZ + 0.235 * S);
    const strobeBar = makeMesh('dock_dorsal_strobe', makeRoundedBox(0.24 * S, 0.036 * S, 0.055 * S, 0.012 * S, 1, 2.5), matGlow, false);
    strobeBar.position.set(0, L.axleY + L.rDrum + 0.14 * S, L.drumZ + 0.06 * S);
    animGroup.add(lensBezel, lensGlass, strobeBar);
    lensBezelGeo.dispose();

    // 4. Primary Rotary Capture Gear Ring (gear_pivot -> spins around Z, centered at [0,0,0])
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.collarZ], {
        role: 'capture_gear',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const holePts = [];
    const holeSeg = 24;
    for (let i = 0; i < holeSeg; i++) {
        const a = (i / holeSeg) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner]);
    }
    const captureRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rRingOuter, L.rRingOuter * 0.89, 0.48),
        L.ringDepth,
        0.016 * S,
        { axis: 'z', bevelSegments: 2, holes: [holePts] }
    ));
    gearPivot.add(markNamedPart(makeMesh('dock_capture_gear_ring', captureRingGeo, matGear)));
    captureRingGeo.dispose();

    // 4 localized alignment emissive pips embedded cleanly on the capture ring face
    const pipGeo = makeRoundedBox(0.055 * S, 0.028 * S, 0.026 * S, 0.008 * S, 1, 2.5);
    for (let p = 0; p < 4; p++) {
        const ang = (p / 4) * Math.PI * 2;
        const rPip = (L.rRingOuter * 0.86 + L.rRingInner) * 0.5;
        const pip = makeMesh(`dock_ring_pip_${p + 1}`, pipGeo, matGlow, false);
        pip.position.set(Math.cos(ang) * rPip, Math.sin(ang) * rPip, L.ringDepth * 0.5 + 0.008 * S);
        pip.rotation.z = ang;
        gearPivot.add(pip);
    }
    pipGeo.dispose();

    // 5. Counter-Rotating Inner Bayonet Lock Ring (ring_inner_pivot -> spins around Z, centered at [0,0,0])
    const innerRingPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.axleY, L.collarZ + 0.045 * S], {
        role: 'bayonet_lock_ring',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerTorusGeo = new THREE.TorusGeometry(L.rInnerRing - 0.025 * S, 0.036 * S, 10, 28);
    innerRingPivot.add(markNamedPart(makeMesh('dock_inner_bayonet_ring', innerTorusGeo, matTrim)));
    innerTorusGeo.dispose();

    const lugGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.075 * S, 0.010 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        const lug = makeMesh(`dock_bayonet_lug_${k + 1}`, lugGeo, matTrim);
        lug.position.set(Math.cos(a) * (L.rInnerRing - 0.045 * S), Math.sin(a) * (L.rInnerRing - 0.045 * S), 0.03 * S);
        lug.rotation.z = a;
        innerRingPivot.add(lug);
    }
    lugGeo.dispose();

    // 6. Articulated Radial Docking Clamp Jaws + Coupled Telescoping Hydraulic Pistons
    const openRad = L.clampOpen * 0.58;
    const jawBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.16 * S, 0.018 * S, 2, 2.5));
    const jawFingerPts = [
        [-0.03 * S, -0.02 * S],
        [0.10 * S, -0.02 * S],
        [0.12 * S, 0.18 * S],
        [0.03 * S, 0.34 * S],
        [-0.08 * S, 0.32 * S],
        [-0.09 * S, 0.24 * S],
        [0.01 * S, 0.19 * S],
        [-0.02 * S, 0.08 * S]
    ];
    const jawFingerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawFingerPts, 0.10 * S, 0.014 * S, { axis: 'y', bevelSegments: 2 }));
    const jawPadGeo = makeRoundedBox(0.055 * S, 0.095 * S, 0.065 * S, 0.012 * S, 1, 2.5);

    for (let i = 0; i < L.clampCount; i++) {
        const theta = (i / L.clampCount) * Math.PI * 2 + Math.PI / L.clampCount;
        const jawMount = makeGroup(`dock_jaw_mount_${i + 1}`);
        jawMount.position.set(0, L.axleY, 0);
        jawMount.rotation.z = theta;
        animGroup.add(jawMount);

        // Stationary hinge clevis on drum rim (strictly outside capture ring radius)
        const clevis = makeMesh(`dock_jaw_clevis_${i + 1}`, jawBracketGeo, matFrame);
        clevis.position.set(L.rJawMount - 0.04 * S, 0, L.jawRingZ - 0.09 * S);
        jawMount.add(clevis);

        const jawPivot = mountPivotAtLocal(`clamp_jaw_${i + 1}_pivot`, jawMount, [L.rJawMount, 0, L.jawRingZ], {
            role: 'docking_jaw',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-6, 42] },
            defaultOpenRatio: L.clampOpen
        });
        const jawOffset = makeOffsetGroup(jawPivot, `clamp_jaw_offset_${i + 1}`, { rot: [0, openRad, 0] });

        const finger = makeMesh(`dock_jaw_finger_${i + 1}`, jawFingerGeo, matHull);
        finger.rotation.x = Math.PI * 0.5;
        finger.position.set(0, 0, 0.02 * S);
        jawOffset.add(finger);

        const gripPad = makeMesh(`dock_jaw_pad_${i + 1}`, jawPadGeo, matBase);
        gripPad.position.set(-0.075 * S, 0, 0.29 * S);
        jawOffset.add(gripPad);

        const tipBeacon = makeMesh(`dock_jaw_beacon_${i + 1}`, makeRoundedBox(0.032 * S, 0.065 * S, 0.028 * S, 0.008 * S, 1, 2.5), matGlow, false);
        tipBeacon.position.set(0.055 * S, 0, 0.28 * S);
        jawOffset.add(tipBeacon);

        buildTelescopingPiston(
            `jaw_piston_${i + 1}`,
            jawMount,
            [L.rDrum + 0.05 * S, 0, L.drumZ + 0.10 * S],
            jawOffset,
            [0.065 * S, 0, 0.14 * S],
            [0.026 * S, 0.015 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.015 * S, maxStrokeRatio: 1.85 }
        );
    }
    jawBracketGeo.dispose();
    jawFingerGeo.dispose();
    jawPadGeo.dispose();

    // 7. Hero Asymmetry: Side Umbilical Telemetry Console (strictly outside 360° rotor sweep)
    let umbilicalGroup = null;
    if (L.hasUmbilicalModule) {
        umbilicalGroup = makeGroup('dock_umbilical_module');
        animGroup.add(umbilicalGroup);

        const consoleBox = markNamedPart(makeMesh('dock_umbilical_console', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.56 * S, 0.34 * S, 0.028 * S, 2, 2.5)), matHull));
        consoleBox.position.set(-0.74 * S, L.baseH + 0.29 * S, -0.24 * S);
        umbilicalGroup.add(consoleBox);

        const consoleTrim = makeMesh('dock_umbilical_cap', makeRoundedBox(0.35 * S, 0.055 * S, 0.37 * S, 0.014 * S, 2, 2.5), matFrame);
        consoleTrim.position.set(-0.74 * S, L.baseH + 0.57 * S, -0.24 * S);
        umbilicalGroup.add(consoleTrim);

        // Circular Pressure Gauge Dial + Decal
        const dialGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.036 * S], [0.082 * S, 0.044 * S], [0, 0.044 * S]], 18);
        dialGeo.rotateX(Math.PI * 0.5);
        const dialMesh = markNamedPart(makeMesh('dock_pressure_dial', dialGeo, matTrim));
        dialMesh.position.set(-0.74 * S, L.baseH + 0.38 * S, -0.075 * S);
        umbilicalGroup.add(dialMesh);
        dialGeo.dispose();

        mountSurfaceDecal('dock_pressure_gauge_face', dialMesh, matGaugeDecal, [0.15 * S, 0.15 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: umbilicalGroup
        });

        // Status Beacon Dome on Console Top
        const beaconPed = makeMesh('dock_umbilical_beacon_ped', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.045 * S, 0.045 * S], [0, 0.045 * S]], 12), matFrame);
        beaconPed.position.set(-0.74 * S, L.baseH + 0.59 * S, -0.24 * S);
        const beaconOrb = makeMesh('dock_umbilical_beacon', new THREE.SphereGeometry(0.048 * S, 12, 8), matGlow, false);
        beaconOrb.position.set(-0.74 * S, L.baseH + 0.66 * S, -0.24 * S);
        umbilicalGroup.add(beaconPed, beaconOrb);

        // Flexible Umbilical Cryo-Conduit bridging Console to Drum
        const conduitGeo = makeTaperedTube([
            [-0.64 * S, L.baseH + 0.52 * S, -0.24 * S],
            [-0.58 * S, L.baseH + 0.68 * S, -0.28 * S],
            [-0.48 * S, L.axleY - 0.12 * S, L.drumZ - 0.10 * S]
        ], [0.034 * S, 0.032 * S, 0.034 * S], 14, 10);
        umbilicalGroup.add(makeMesh('dock_umbilical_conduit', conduitGeo, matBase));
        conduitGeo.dispose();
    }

    // 8. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rDrum + 0.24 * S), L.axleY, L.drumZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rDrum + 0.24 * S, L.axleY, L.drumZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('custom_docking_port', animGroup, [0, L.axleY, L.jawRingZ + 0.26 * S], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider(baseSlab, { name: 'col_dock_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([drumMesh, gearPivot], { name: 'col_dock_collar', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (umbilicalGroup) {
        addAutoCollider(umbilicalGroup, { name: 'col_dock_umbilical', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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
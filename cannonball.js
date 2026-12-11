// Asset: cannonball | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo | Rig: projectile_flight | 4-Stage Naval Siege Ordnance

export const meta = {
    id: 'cannonball',
    name: 'Heavy Naval Cannonball',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'cannonball', 'pirate', 'naval', 'siege', 'ordnance', 'bomb', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cast_iron', options: ['cast_iron', 'royal_brass', 'cursed_abyss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballRadius: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.24, step: 0.02 },
        ordnanceStyle: { type: 'select', group: 'structure', default: 'band_riveted', options: ['band_riveted', 'spiked_breacher', 'chain_shot'] },
        hasFuseAssembly: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Siege Shot', values: { colorway: 'cast_iron', accentColor: '', ballRadius: 0.20, ordnanceStyle: 'band_riveted', hasFuseAssembly: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Deck Shot', values: { colorway: 'cast_iron', accentColor: '', ballRadius: 0.16, ordnanceStyle: 'band_riveted', hasFuseAssembly: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Breacher Shot', values: { colorway: 'royal_brass', accentColor: '', ballRadius: 0.24, ordnanceStyle: 'spiked_breacher', hasFuseAssembly: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Cursed Abyssal Bomb', values: { colorway: 'cursed_abyss', accentColor: '#00E5FF', ballRadius: 0.21, ordnanceStyle: 'band_riveted', hasFuseAssembly: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin Chain-Shot Rig', values: { colorway: 'royal_brass', accentColor: '#FF9E2C', ballRadius: 0.19, ordnanceStyle: 'chain_shot', hasFuseAssembly: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['naval_deck_cannon', 'blackpowder_keg', 'pirate_flintlock_pistol', 'boarding_cutlass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cast_iron', 'royal_brass', 'cursed_abyss'], 'cast_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballRadius = clamp(options.ballRadius, 0.16, 0.24, 0.20);
    const ordnanceStyle = pick(options.ordnanceStyle, ['band_riveted', 'spiked_breacher', 'chain_shot'], 'band_riveted');
    const hasFuseAssembly = options.hasFuseAssembly !== undefined ? Boolean(options.hasFuseAssembly) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ballRadius, ordnanceStyle, hasFuseAssembly, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: colorway === 'cursed_abyss' ? 'epic' : 'rare'
    });

    const PALETTES = {
        cast_iron: { iron: '#3A414A', brass: '#D4A24C', steel: '#B8C4D0', trim: '#2A2F36', fuse: '#C8A776', glow: '#FF9E2C' },
        royal_brass: { iron: '#4B4440', brass: '#E2B454', steel: '#D0D8E0', trim: '#382B24', fuse: '#D4B788', glow: '#FF7A1A' },
        cursed_abyss: { iron: '#2A3642', brass: '#5D8C96', steel: '#9FC4D4', trim: '#1E2730', fuse: '#7E8F98', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cast_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBall = ballRadius * S;
    const L = strictLayout({
        S,
        rBall,
        rBand: rBall * 1.065,
        bandHalfZ: 0.036 * S,
        rNose: rBall * 0.48,
        noseLen: 0.068 * S,
        breacherLen: 0.155 * S,
        chainLen: 0.175 * S,
        rSabot: rBall * 0.56,
        sabotLen: 0.072 * S,
        rPlug: rBall * 0.28,
        plugLen: 0.044 * S,
        fuseLen: 0.115 * S,
        rFuse: 0.015 * S,
        rRivet: 0.014 * S,
        rBadge: 0.044 * S
    });

    const matIron = makeMat('mat_cb_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.48, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'metal', weathering: 'subtle', aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_cb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_cb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94,
        aoAxis: 'uniform'
    });
    const matTrim = makeMat('mat_cb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.28, hdrMetalness: 0.55,
        microKind: 'metal', aoAxis: 'uniform'
    });
    const matFuse = makeMat('mat_cb_fuse', 'cloth_accent', {
        color: pal.fuse, roughness: 0.88, metalness: 0.02,
        microKind: 'woven_basket', aoAxis: 'uniform'
    });
    const matGlow = makeMat('mat_cb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10, aoAxis: 'uniform',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cb_iron) matByName.mat_cb_iron.color.set(p.iron);
        if (matByName.mat_cb_brass) matByName.mat_cb_brass.color.set(p.brass);
        if (matByName.mat_cb_steel) matByName.mat_cb_steel.color.set(p.steel);
        if (matByName.mat_cb_trim) matByName.mat_cb_trim.color.set(p.trim);
        if (matByName.mat_cb_fuse) matByName.mat_cb_fuse.color.set(p.fuse);
        if (matByName.mat_cb_glow) {
            matByName.mat_cb_glow.color.set(g);
            setDayEmissive(matByName.mat_cb_glow, g, 0.42);
            setNightEmissive(matByName.mat_cb_glow, g, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm || 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Primary spherical cast-iron ordnance body (watertight lathe rotated onto +Z)
    const shellPts = [[0, -L.rBall]];
    const shellSegs = 14;
    for (let i = 1; i < shellSegs; i++) {
        const phi = -Math.PI * 0.5 + (i / shellSegs) * Math.PI;
        const seamBulge = Math.abs(phi) < 0.16 ? 1.012 : 1.0;
        shellPts.push([Math.cos(phi) * L.rBall * seamBulge, Math.sin(phi) * L.rBall]);
    }
    shellPts.push([0, L.rBall]);
    const shellGeo = makeLatheProfile(shellPts, 20);
    shellGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('proj_iron_shell', shellGeo, matIron)));
    shellGeo.dispose();

    // Equatorial brass reinforcing band
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBall * 0.94, -L.bandHalfZ],
        [L.rBand, -L.bandHalfZ * 0.80],
        [L.rBand * 1.018, 0],
        [L.rBand, L.bandHalfZ * 0.80],
        [L.rBall * 0.94, L.bandHalfZ]
    ], 20), 0.14);
    bandGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('proj_equator_band', bandGeo, matBrass)));
    bandGeo.dispose();

    // 8 chunky rivets around equatorial band (offset 22.5 deg to clear top crest medallion)
    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet * 0.92, L.rRivet * 0.55], [L.rRivet * 0.45, L.rRivet * 0.85], [0, L.rRivet * 0.92]
    ], 8);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI * 0.25) + Math.PI * 0.125;
        const rivet = makeMesh(`proj_equator_rivet_${i + 1}`, rivetGeo, matSteel);
        rivet.position.set(Math.cos(ang) * (L.rBand - 0.004 * S), Math.sin(ang) * (L.rBand - 0.004 * S), 0);
        rivet.rotation.z = ang - Math.PI * 0.5;
        spinPivot.add(rivet);
    }
    rivetGeo.dispose();

    // Top circular ordnance crest boss + crisp circular canvas decal
    const badgeGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rBadge * 1.06, -0.012 * S], [L.rBadge, 0.012 * S], [L.rBadge * 0.90, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const badgeBoss = markNamedPart(makeMesh('proj_badge_boss', badgeGeo, matBrass));
    badgeBoss.position.set(0, L.rBand - 0.003 * S, 0);
    spinPivot.add(badgeBoss);
    badgeGeo.dispose();

    const matCrest = makeCanvasDecal('mat_cb_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#242A32';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E2B454';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(cx - w * 0.05, cy - h * 0.24, w * 0.10, h * 0.48);
        ctx2d.fillRect(cx - w * 0.22, cy - h * 0.04, w * 0.44, h * 0.09);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + h * 0.04, w * 0.22, 0.2, Math.PI - 0.2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E2B454';
        ctx2d.font = `bold ${Math.round(h * 0.15)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('24LB', cx, h * 0.26, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('proj_ordnance_decal', badgeBoss, matCrest, [L.rBadge * 1.62, L.rBadge * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: spinPivot
    });

    // Asymmetric rear-right forged hoist bracket & lifting ring
    const hoistBracketGeo = makeBeveledExtrude([
        [-0.022 * S, -0.010 * S], [0.022 * S, -0.010 * S], [0.016 * S, 0.026 * S], [-0.016 * S, 0.026 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S });
    const hoistAng = Math.PI * 0.72;
    const hoistZ = -L.rBall * 0.38;
    const rShellAtHoist = Math.sqrt(Math.max(0.001, L.rBall * L.rBall - hoistZ * hoistZ));
    const hoistBracket = markNamedPart(makeMesh('proj_hoist_bracket', hoistBracketGeo, matTrim));
    hoistBracket.position.set(Math.cos(hoistAng) * (rShellAtHoist - 0.010 * S), Math.sin(hoistAng) * (rShellAtHoist - 0.010 * S), hoistZ);
    hoistBracket.rotation.z = hoistAng - Math.PI * 0.5;
    spinPivot.add(hoistBracket);
    hoistBracketGeo.dispose();

    const hoistRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 16);
    const hoistRing = markNamedPart(makeMesh('proj_hoist_ring', hoistRingGeo, matSteel));
    hoistRing.position.set(Math.cos(hoistAng) * (rShellAtHoist + 0.020 * S), Math.sin(hoistAng) * (rShellAtHoist + 0.020 * S), hoistZ);
    hoistRing.rotation.set(0.22, 0.35, hoistAng);
    spinPivot.add(hoistRing);
    hoistRingGeo.dispose();

    // 4 recessed pressure/ember vents on forward hemisphere (localized night emissive accent)
    const ventGeo = makeRecessedPanel(0.042 * S, 0.042 * S, 0.022 * S, 0.007 * S, 0.010 * S, 0.003 * S);
    const emberPlugGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
    const ventZ = L.rBall * 0.44;
    const rShellAtVent = Math.sqrt(Math.max(0.001, L.rBall * L.rBall - ventZ * ventZ));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`proj_ember_vent_${i + 1}`, ventGeo, matTrim);
        vent.position.set(Math.cos(a) * (rShellAtVent - 0.004 * S), Math.sin(a) * (rShellAtVent - 0.004 * S), ventZ);
        vent.rotation.order = 'ZYX';
        vent.rotation.set(Math.PI * 0.34, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);

        const core = makeMesh(`proj_ember_core_${i + 1}`, emberPlugGeo, matGlow, false);
        core.position.set(Math.cos(a) * (rShellAtVent + 0.001 * S), Math.sin(a) * (rShellAtVent + 0.001 * S), ventZ + 0.002 * S);
        spinPivot.add(core);
    }
    ventGeo.dispose();
    emberPlugGeo.dispose();

    // Stage 1: Front Nose Impact Cap / Warhead Assembly (+Z)
    const noseBaseZ = L.rBall * 0.84;
    const noseCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rNose * 1.05, 0], [L.rNose * 0.96, L.noseLen * 0.45],
        [L.rNose * 0.68, L.noseLen * 0.88], [L.rNose * 0.48, L.noseLen], [0, L.noseLen]
    ], 16), 0.14);
    noseCapGeo.rotateX(Math.PI * 0.5);
    const noseCap = markNamedPart(makeMesh('proj_nose_cap', noseCapGeo, matBrass));
    noseCap.position.set(0, 0, noseBaseZ);
    spinPivot.add(noseCap);
    noseCapGeo.dispose();

    const noseBossGeo = makeRecessedPanel(L.rNose * 0.96, L.rNose * 0.96, 0.026 * S, 0.010 * S, 0.012 * S, 0.004 * S);
    const noseBoss = markNamedPart(makeMesh('proj_nose_boss', noseBossGeo, matSteel));
    noseBoss.position.set(0, 0, noseBaseZ + L.noseLen - 0.006 * S);
    spinPivot.add(noseBoss);
    noseBossGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.016 * S], [0.038 * S, -0.022 * S], [0.044 * S, 0.012 * S], [0.012 * S, 0.024 * S], [0, 0.018 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const lug = makeMesh(`proj_nose_lug_${i + 1}`, lugGeo, matTrim);
        lug.position.set(Math.cos(a) * L.rNose * 0.82, Math.sin(a) * L.rNose * 0.82, noseBaseZ + 0.010 * S);
        lug.rotation.set(0, 0, a);
        spinPivot.add(lug);
    }
    lugGeo.dispose();

    let noseTipZ = noseBaseZ + L.noseLen + 0.012 * S;

    if (ordnanceStyle === 'spiked_breacher') {
        const spikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.breacherLen, 0.072 * S, 0.082 * S, 0.044 * S, 0.36), 0.18);
        spikeGeo.rotateX(Math.PI * 0.5);
        const mainSpike = markNamedPart(makeMesh('proj_breacher_spike', spikeGeo, matSteel));
        mainSpike.position.set(0, 0, noseBaseZ + L.noseLen - 0.018 * S);
        spinPivot.add(mainSpike);
        spikeGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.018 * S, 0.024 * S], [0, 0.052 * S]
        ], 6), 0.14);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const stud = makeMesh(`proj_breacher_stud_${i + 1}`, studGeo, matSteel);
            stud.position.set(Math.cos(a) * L.rBall * 0.68, Math.sin(a) * L.rBall * 0.68, L.rBall * 0.66);
            stud.rotation.order = 'ZYX';
            stud.rotation.set(Math.PI * 0.28, 0, a - Math.PI * 0.5);
            spinPivot.add(stud);
        }
        studGeo.dispose();
        noseTipZ = noseBaseZ + L.noseLen - 0.018 * S + L.breacherLen;
    } else if (ordnanceStyle === 'chain_shot') {
        const shackleGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 16);
        const shackle = markNamedPart(makeMesh('proj_chain_shackle', shackleGeo, matSteel));
        shackle.position.set(0, 0, noseBaseZ + L.noseLen + 0.016 * S);
        shackle.rotation.y = Math.PI * 0.5;
        spinPivot.add(shackle);
        shackleGeo.dispose();

        const linkPts = [];
        for (let k = 0; k < 12; k++) {
            const t = (k / 12) * Math.PI * 2;
            linkPts.push([Math.cos(t) * 0.018 * S, 0, Math.sin(t) * 0.034 * S]);
        }
        const linkGeo = makeTaperedTube(linkPts, 0.008 * S, 14, 6, { closed: true });
        for (let i = 0; i < 3; i++) {
            const link = makeMesh(`proj_chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matTrim : matSteel);
            link.position.set(0, 0, noseBaseZ + L.noseLen + 0.052 * S + i * 0.044 * S);
            link.rotation.z = i % 2 === 0 ? 0 : Math.PI * 0.5;
            spinPivot.add(link);
        }
        linkGeo.dispose();

        const counterGeo = makeLatheProfile([
            [0, -0.032 * S], [0.034 * S, -0.022 * S], [0.042 * S, 0], [0.030 * S, 0.024 * S], [0, 0.032 * S]
        ], 12);
        counterGeo.rotateX(Math.PI * 0.5);
        const counterWeight = markNamedPart(makeMesh('proj_chain_counterweight', counterGeo, matIron));
        counterWeight.position.set(0, 0, noseBaseZ + L.noseLen + L.chainLen - 0.008 * S);
        spinPivot.add(counterWeight);
        counterGeo.dispose();
        noseTipZ = noseBaseZ + L.noseLen + L.chainLen + 0.024 * S;
    }

    // Stage 3: Rear Sabot Collar & 4 Canted Stabilizer Guide Fins (-Z)
    const sabotStartZ = -L.rBall * 0.80;
    const sabotEndZ = sabotStartZ - L.sabotLen;
    const sabotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSabot * 0.62, 0], [L.rSabot * 0.78, L.sabotLen * 0.25],
        [L.rSabot * 0.96, L.sabotLen * 0.72], [L.rSabot * 1.04, L.sabotLen], [0, L.sabotLen]
    ], 16), 0.14);
    sabotGeo.rotateX(Math.PI * 0.5);
    const rearSabot = markNamedPart(makeMesh('proj_rear_sabot', sabotGeo, matBrass));
    rearSabot.position.set(0, 0, sabotEndZ);
    spinPivot.add(rearSabot);
    sabotGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.sabotLen * 1.15, 0], [L.sabotLen * 1.25, 0.034 * S],
        [L.sabotLen * 0.55, 0.052 * S], [0.008 * S, 0.028 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const fin = markNamedPart(makeMesh(`proj_sabot_fin_${i + 1}`, finGeo, matTrim));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.07, 0, ang);
        fin.position.set(Math.cos(ang) * L.rSabot * 0.64, Math.sin(ang) * L.rSabot * 0.64, sabotEndZ - 0.006 * S);
        spinPivot.add(fin);
    }
    finGeo.dispose();

    // Stage 4: Rear Fuse Plug, Braided Hemp Fuse & Spark Core
    const plugEndZ = sabotEndZ - L.plugLen;
    const plugGeo = makeLatheProfile([
        [0, 0], [L.rPlug * 0.84, 0], [L.rPlug * 1.06, L.plugLen * 0.35],
        [L.rPlug * 1.02, L.plugLen * 0.85], [L.rPlug * 0.88, L.plugLen], [0, L.plugLen]
    ], 12);
    plugGeo.rotateX(Math.PI * 0.5);
    const breechPlug = markNamedPart(makeMesh('proj_breech_plug', plugGeo, matTrim));
    breechPlug.position.set(0, 0, plugEndZ);
    spinPivot.add(breechPlug);
    plugGeo.dispose();

    let tailTipZ = plugEndZ - 0.022 * S;

    if (hasFuseAssembly) {
        const fusePts = [
            [0, 0, plugEndZ + 0.012 * S],
            [0.008 * S, 0.010 * S, plugEndZ - L.fuseLen * 0.32],
            [-0.010 * S, 0.020 * S, plugEndZ - L.fuseLen * 0.68],
            [0.012 * S, 0.014 * S, plugEndZ - L.fuseLen]
        ];
        const fuseGeo = makeTaperedTube(fusePts, [L.rFuse, L.rFuse * 0.94, L.rFuse * 0.88, L.rFuse * 0.78], 18, 7);
        spinPivot.add(markNamedPart(makeMesh('proj_braided_fuse', fuseGeo, matFuse)));
        fuseGeo.dispose();

        const tipPos = fusePts[fusePts.length - 1];
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', spinPivot, tipPos, {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const sparkCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        corePivot.add(markNamedPart(makeMesh('proj_fuse_ember_core', sparkCoreGeo, matGlow, false)));
        sparkCoreGeo.dispose();

        const sparkRingGeo = new THREE.TorusGeometry(0.032 * S, 0.0045 * S, 6, 16);
        corePivot.add(makeMesh('proj_fuse_spark_ring', sparkRingGeo, matGlow, false));
        sparkRingGeo.dispose();

        const shardGeo = makeDiamondBlade(0.032 * S, 0.010 * S, 0.012 * S, 0.006 * S, 0.35);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const sh = makeMesh(`proj_fuse_spark_${i + 1}`, shardGeo, matGlow, false);
            sh.position.set(Math.cos(a) * 0.014 * S, Math.sin(a) * 0.014 * S, -0.004 * S);
            sh.rotation.z = a - Math.PI * 0.5;
            corePivot.add(sh);
        }
        shardGeo.dispose();
        tailTipZ = plugEndZ - L.fuseLen - 0.024 * S;
    } else {
        const boltGeo = makeRecessedPanel(L.rPlug * 1.45, L.rPlug * 1.45, 0.026 * S, 0.008 * S, 0.012 * S, 0.004 * S);
        const breechBolt = markNamedPart(makeMesh('proj_breech_seal_cap', boltGeo, matBrass));
        breechBolt.rotation.y = Math.PI;
        breechBolt.position.set(0, 0, plugEndZ - 0.008 * S);
        spinPivot.add(breechBolt);
        boltGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, noseTipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, tailTipZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_cannonball_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
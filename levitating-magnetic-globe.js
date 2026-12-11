// Asset: levitating_magnetic_globe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'levitating_magnetic_globe',
    name: 'Levitating Magnetic Globe',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'magnetic_levitation', 'orbital_telemetry'],
    sceneTags: ['globe', 'levitating', 'magnetic', 'science', 'education', 'desk', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'walnut_brass', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        globeRadius: { type: 'number', group: 'proportion', default: 0.25, min: 0.20, max: 0.30, step: 0.02 },
        frameStyle: { type: 'select', group: 'structure', default: 'c_arm', options: ['c_arm', 'halo_base'] },
        orbitCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian C-Arm', values: { colorway: 'obsidian_cyan', accentColor: '', globeRadius: 0.25, frameStyle: 'c_arm', orbitCount: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Halo Base', values: { colorway: 'arctic_cobalt', accentColor: '', globeRadius: 0.20, frameStyle: 'halo_base', orbitCount: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Walnut Brass', values: { colorway: 'walnut_brass', accentColor: '', globeRadius: 0.30, frameStyle: 'c_arm', orbitCount: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Mag-Lev Lab', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', globeRadius: 0.26, frameStyle: 'c_arm', orbitCount: 1, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Orbital Halo Rig', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', globeRadius: 0.24, frameStyle: 'halo_base', orbitCount: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['molecular_helix_stand', 'orrery_solar_model', 'holographic_prism_pedestal', 'desktop_gyroscope_sculpture'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'walnut_brass', 'arctic_cobalt'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const globeRadius = clamp(options.globeRadius, 0.20, 0.30, 0.25);
    const frameStyle = pick(options.frameStyle, ['c_arm', 'halo_base'], 'c_arm');
    const orbitCount = clampInt(options.orbitCount, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, globeRadius, frameStyle, orbitCount, nightMode, scale: S });

    const PALETTES = {
        obsidian_cyan: { plinth: '#262B35', metal: '#B8C4D0', trim: '#3A414A', ocean: '#1D4E89', land: '#4BA373', glass: '#8FD3F4', glow: '#00E5FF' },
        walnut_brass: { plinth: '#6E4726', metal: '#D4A24C', trim: '#4A311C', ocean: '#22577A', land: '#D6B678', glass: '#B5E2FA', glow: '#FF9E2C' },
        arctic_cobalt: { plinth: '#D8E1EA', metal: '#2F6FD6', trim: '#525964', ocean: '#1B5E9E', land: '#56A846', glass: '#9CE0FF', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rGlobe = globeRadius * S;
    const rBase = Math.max(0.34 * S, rGlobe * 1.44);
    const baseH = 0.135 * S;
    const airGapBot = 0.145 * S;
    const globeY = baseH + airGapBot + rGlobe;
    const rArmOuter = rGlobe + 0.175 * S;
    const topPodY = globeY + rGlobe + 0.145 * S;

    const L = strictLayout({
        S,
        rGlobe,
        rBase,
        rDeck: rBase * 0.86,
        baseH,
        footH: 0.022 * S,
        airGapBot,
        globeY,
        rArmOuter,
        topPodY,
        frameIsCArm: frameStyle === 'c_arm' ? 1 : 0,
        orbitCount
    });

    const matPlinth = makeMat('mat_globe_plinth', 'primary_surface', {
        color: pal.plinth, roughness: 0.80, metalness: 0.04,
        microKind: colorway === 'walnut_brass' ? 'wood' : 'rubber'
    });
    const matMetal = makeMat('mat_globe_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_globe_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.55
    });
    const matOcean = makeMat('mat_globe_ocean', 'primary_surface', {
        color: pal.ocean, roughness: 0.16, metalness: 0.12, hdrClearcoat: 0.85
    });
    const matLand = makeMat('mat_globe_land', 'secondary_trim', {
        color: pal.land, roughness: 0.52, metalness: 0.06, microKind: 'cork'
    });
    const matGlass = makeMat('mat_globe_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_globe_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E131B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 32, 12, h - 64);
        ctx2d.fillStyle = '#E8F1F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MAG-LEV 9.81T', 58, 72, w - 90);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('FLUX LOCK · 23.4 DEG', 58, 118, w - 90);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_globe_plinth) matByName.mat_globe_plinth.color.set(p.plinth);
        if (matByName.mat_globe_metal) matByName.mat_globe_metal.color.set(p.metal);
        if (matByName.mat_globe_trim) matByName.mat_globe_trim.color.set(p.trim);
        if (matByName.mat_globe_ocean) matByName.mat_globe_ocean.color.set(p.ocean);
        if (matByName.mat_globe_land) matByName.mat_globe_land.color.set(p.land);
        if (matByName.mat_globe_glass) matByName.mat_globe_glass.color.set(p.glass);
        if (matByName.mat_globe_glow) {
            matByName.mat_globe_glow.color.set(g);
            setDayEmissive(matByName.mat_globe_glow, g, 0.40);
            setNightEmissive(matByName.mat_globe_glow, g, 1.55);
        }
        if (matByName.mat_globe_plaque_decal) {
            setDayEmissive(matByName.mat_globe_plaque_decal, g, 0.30);
            setNightEmissive(matByName.mat_globe_plaque_decal, g, 1.35);
        }
    });

    // 1. Stepped Magnetic Induction Plinth
    const plinthProfile = [
        [0, L.footH * 0.6],
        [L.rBase * 0.94, L.footH * 0.6],
        [L.rBase, L.footH + 0.018 * S],
        [L.rBase * 0.99, L.baseH * 0.62],
        [L.rBase * 0.92, L.baseH * 0.88],
        [L.rDeck, L.baseH],
        [0, L.baseH]
    ];
    const plinthBase = markNamedPart(makeMesh('globe_plinth_base', makeLatheProfile(plinthProfile, 28), matPlinth));
    animGroup.add(plinthBase);

    const footGeo = makeRoundedBox(0.085 * S, L.footH, 0.085 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const foot = makeMesh(`globe_plinth_foot_${i + 1}`, footGeo, matTrim);
        foot.position.set(Math.cos(ang) * L.rBase * 0.78, L.footH * 0.5, Math.sin(ang) * L.rBase * 0.78);
        foot.rotation.y = -ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const deckProfile = [
        [0, L.baseH - 0.008 * S],
        [L.rDeck * 0.94, L.baseH - 0.008 * S],
        [L.rDeck * 0.96, L.baseH + 0.014 * S],
        [L.rDeck * 0.76, L.baseH + 0.020 * S],
        [L.rDeck * 0.58, L.baseH + 0.006 * S],
        [0, L.baseH + 0.004 * S]
    ];
    const inductionDeck = markNamedPart(makeMesh('globe_induction_deck', makeLatheProfile(deckProfile, 28), matMetal));
    animGroup.add(inductionDeck);

    const coilGeo = new THREE.TorusGeometry(L.rDeck * 0.62, 0.012 * S, 10, 28);
    const inductionCoil = markNamedPart(makeMesh('globe_induction_coil', coilGeo, matGlow, false));
    inductionCoil.rotation.x = Math.PI * 0.5;
    inductionCoil.position.set(0, L.baseH + 0.015 * S, 0);
    animGroup.add(inductionCoil);
    coilGeo.dispose();

    const coreWellGeo = makeLatheProfile([
        [0, L.baseH],
        [L.rDeck * 0.42, L.baseH],
        [L.rDeck * 0.40, L.baseH + 0.016 * S],
        [L.rDeck * 0.22, L.baseH + 0.022 * S],
        [0, L.baseH + 0.022 * S]
    ], 24);
    const coreWell = makeMesh('globe_emitter_core', coreWellGeo, matTrim);
    animGroup.add(coreWell);

    const tickGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.052 * S, 0.004 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const tick = makeMesh(`globe_deck_tick_${i + 1}`, tickGeo, matTrim);
        tick.position.set(Math.cos(ang) * L.rDeck * 0.84, L.baseH + 0.018 * S, Math.sin(ang) * L.rDeck * 0.84);
        tick.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(tick);
    }
    tickGeo.dispose();

    // Front Telemetry Plaque Console (external mountOnBounds + mountSurfaceDecal)
    const plaqueHousing = markNamedPart(makeMesh(
        'globe_plaque_bezel',
        makeRoundedBox(0.28 * S, 0.084 * S, 0.044 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinthBase, '+z', 0.012 * S, [0, 0.004 * S, 0], animGroup);
    mountSurfaceDecal('globe_plaque_face', plaqueHousing, matPlaque, [0.236 * S, 0.060 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Power Port & Cooling Louvers (Back 3/4 polish)
    const rearPanel = markNamedPart(makeMesh(
        'globe_rear_vent_bay',
        makeRecessedPanel(0.20 * S, 0.072 * S, 0.036 * S, 0.014 * S, 0.016 * S, 0.005 * S),
        matTrim
    ));
    rearPanel.rotation.y = Math.PI;
    mountOnBounds(rearPanel, plinthBase, '-z', 0.014 * S, [0, 0.004 * S, 0], animGroup);

    const jackGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0.011 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const powerJack = makeMesh('globe_rear_power_jack', jackGeo, matMetal);
    powerJack.rotation.x = -Math.PI * 0.5;
    powerJack.position.set(0.055 * S, L.baseH * 0.54, -(L.rBase + 0.002 * S));
    animGroup.add(powerJack);

    const finGeo = makeRoundedBox(0.080 * S, 0.009 * S, 0.016 * S, 0.003 * S, 2, 2.4);
    for (let i = 0; i < 2; i++) {
        const fin = makeMesh(`globe_rear_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(-0.025 * S, L.baseH * (0.44 + i * 0.18), -(L.rBase + 0.006 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 2. Suspension Frame (C-Arm vs Halo Stabilizer Pylons)
    if (frameStyle === 'c_arm') {
        const armAnchor = makeMesh(
            'globe_carm_base_collar',
            makeRoundedBox(0.11 * S, 0.075 * S, 0.125 * S, 0.016 * S, 2, roleProfile.smoothness),
            matTrim
        );
        armAnchor.position.set(-L.rBase * 0.74, L.baseH * 0.72, 0);
        animGroup.add(armAnchor);

        const armPts = [];
        const steps = 12;
        const xStart = -L.rBase * 0.74;
        const yStart = L.baseH * 0.70;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = Math.PI * 1.18 - t * Math.PI * 0.68;
            const px = Math.cos(ang) * L.rArmOuter;
            const py = L.globeY + Math.sin(ang) * (L.topPodY - L.globeY);
            const blend = t < 0.15 ? t / 0.15 : 1;
            const x = xStart * (1 - blend) + px * blend;
            const y = yStart * (1 - blend) + py * blend;
            armPts.push([x, y, 0]);
        }
        armPts.push([0, L.topPodY + 0.018 * S, 0]);

        const armGeo = makeTaperedTube(armPts, [0.044 * S, 0.040 * S, 0.036 * S, 0.034 * S, 0.032 * S], 28, 12, {
            profile: 'rect', aspect: 0.62, widthHint: [0, 0, 1], capEnds: true
        });
        const cArmMesh = markNamedPart(makeMesh('globe_carm_arch', armGeo, matPlinth));
        animGroup.add(cArmMesh);

        const spinePts = armPts.slice(1, -1).map(([x, y, z]) => [x - 0.022 * S, y + 0.008 * S, z]);
        const spineGeo = makeTaperedTube(spinePts, 0.014 * S, 22, 8, {
            profile: 'd_trim', widthHint: [0, 0, 1], capEnds: true
        });
        const cArmSpine = makeMesh('globe_carm_metal_spine', spineGeo, matMetal);
        animGroup.add(cArmSpine);

        const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        for (const idx of [2, 5, 8, 10]) {
            const pt = armPts[idx];
            for (const sz of [-1, 1]) {
                const rivet = makeMesh(`globe_carm_rivet_${idx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
                rivet.position.set(pt[0], pt[1], sz * 0.034 * S);
                animGroup.add(rivet);
            }
        }
        rivetGeo.dispose();

        const podProfile = [
            [0, L.topPodY - 0.032 * S],
            [0.068 * S, L.topPodY - 0.032 * S],
            [0.088 * S, L.topPodY - 0.014 * S],
            [0.092 * S, L.topPodY + 0.024 * S],
            [0.064 * S, L.topPodY + 0.046 * S],
            [0, L.topPodY + 0.052 * S]
        ];
        const topPod = markNamedPart(makeMesh('globe_top_magnet_pod', makeLatheProfile(podProfile, 24), matMetal));
        animGroup.add(topPod);

        const topLedGeo = new THREE.TorusGeometry(0.054 * S, 0.010 * S, 8, 24);
        const topLed = makeMesh('globe_top_emitter_ring', topLedGeo, matGlow, false);
        topLed.rotation.x = Math.PI * 0.5;
        topLed.position.set(0, L.topPodY - 0.032 * S, 0);
        animGroup.add(topLed);
        topLedGeo.dispose();
    } else {
        const pylonAngles = [Math.PI * 0.16, Math.PI * 0.84, Math.PI * 1.50];
        const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
        for (let i = 0; i < pylonAngles.length; i++) {
            const ang = pylonAngles[i];
            const pA = [Math.cos(ang) * L.rDeck * 0.82, L.baseH - 0.010 * S, Math.sin(ang) * L.rDeck * 0.82];
            const pB = [Math.cos(ang) * (L.rGlobe + 0.085 * S), L.baseH + 0.165 * S, Math.sin(ang) * (L.rGlobe + 0.085 * S)];
            const pylon = markNamedPart(makeStrutBetween(
                `globe_stabilizer_pylon_${i + 1}`, pA, pB, [0.026 * S, 0.015 * S], matMetal,
                { embedA: 0.018 * S, embedB: 0.012 * S, radialSeg: 10, parent: animGroup }
            ));
            const tip = makeMesh(`globe_pylon_emitter_${i + 1}`, tipGeo, matGlow, false);
            tip.position.set(pB[0], pB[1], pB[2]);
            animGroup.add(tip);
            void pylon;
        }
        tipGeo.dispose();

        const fieldHaloGeo = new THREE.TorusGeometry(L.rGlobe * 0.72, 0.010 * S, 8, 28);
        const fieldHalo = markNamedPart(makeMesh('globe_mag_field_halo', fieldHaloGeo, matGlow, false));
        fieldHalo.rotation.x = Math.PI * 0.5;
        fieldHalo.position.set(0, L.baseH + L.airGapBot * 0.52, 0);
        fieldHalo.userData.allowFloat = true;
        animGroup.add(fieldHalo);
        fieldHaloGeo.dispose();
    }

    // 3. Levitating Magnetic Globe (Zeroed core_pivot + 23.4 deg Axial Tilt Offset)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.70 }
    }));
    const tiltOffset = makeOffsetGroup(corePivot, 'globe_axial_tilt_offset', { rot: [0, 0, -0.409] });

    const oceanGeo = new THREE.SphereGeometry(L.rGlobe, 28, 20);
    const oceanMesh = markNamedPart(makeMesh('globe_ocean_sphere', oceanGeo, matOcean));
    oceanMesh.userData.allowFloat = true;
    tiltOffset.add(oceanMesh);
    oceanGeo.dispose();

    // Sculpted 3D Relief Continents conformed around the sphere
    const CONTINENTS = [
        { name: 'na', lat: 36, lon: -96, sx: 1.25, sy: 0.95, sz: 0.36, r: 0.34, seed: 11 },
        { name: 'sa', lat: -16, lon: -60, sx: 0.78, sy: 1.18, sz: 0.34, r: 0.27, seed: 23 },
        { name: 'eu', lat: 46, lon: 22, sx: 1.10, sy: 0.78, sz: 0.34, r: 0.26, seed: 37 },
        { name: 'af', lat: 4, lon: 20, sx: 0.92, sy: 1.15, sz: 0.36, r: 0.31, seed: 49 },
        { name: 'as', lat: 38, lon: 92, sx: 1.45, sy: 1.02, sz: 0.36, r: 0.36, seed: 61 },
        { name: 'au', lat: -25, lon: 134, sx: 0.95, sy: 0.72, sz: 0.32, r: 0.22, seed: 73 },
        { name: 'an', lat: -82, lon: 0, sx: 1.35, sy: 1.35, sz: 0.28, r: 0.24, seed: 89 }
    ];
    const tmpDir = new THREE.Vector3();
    const tmpUp = new THREE.Vector3(0, 0, 1);
    const tmpQuat = new THREE.Quaternion();
    for (const c of CONTINENTS) {
        const phi = (90 - c.lat) * (Math.PI / 180);
        const theta = c.lon * (Math.PI / 180);
        tmpDir.set(Math.sin(phi) * Math.sin(theta), Math.cos(phi), Math.sin(phi) * Math.cos(theta)).normalize();
        const landGeo = makeSmoothBlob(L.rGlobe * c.r, {
            wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2,
            scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed
        });
        const landMesh = makeMesh(`globe_continent_${c.name}`, landGeo, matLand);
        const surfDist = L.rGlobe * 0.945;
        landMesh.position.copy(tmpDir).multiplyScalar(surfDist);
        tmpQuat.setFromUnitVectors(tmpUp, tmpDir);
        landMesh.quaternion.copy(tmpQuat);
        landMesh.userData.allowFloat = true;
        tiltOffset.add(landMesh);
    }

    const eqGeo = new THREE.TorusGeometry(L.rGlobe + 0.008 * S, 0.006 * S, 8, 32);
    const equatorRing = makeMesh('globe_equator_band', eqGeo, matMetal);
    equatorRing.rotation.x = Math.PI * 0.5;
    equatorRing.userData.allowFloat = true;
    tiltOffset.add(equatorRing);
    eqGeo.dispose();

    const poleCapGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.032 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const poleLedGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'north' : 'south';
        const cap = makeMesh(`globe_pole_cap_${tag}`, poleCapGeo, matMetal);
        cap.position.set(0, sy * (L.rGlobe - 0.006 * S), 0);
        if (sy < 0) cap.rotation.x = Math.PI;
        cap.userData.allowFloat = true;
        tiltOffset.add(cap);

        const led = makeMesh(`globe_pole_emitter_${tag}`, poleLedGeo, matGlow, false);
        led.position.set(0, sy * (L.rGlobe + 0.014 * S), 0);
        led.userData.allowFloat = true;
        tiltOffset.add(led);
    }
    poleCapGeo.dispose();
    poleLedGeo.dispose();

    const atmoGeo = new THREE.TorusGeometry(L.rGlobe + 0.024 * S, 0.009 * S, 10, 32);
    const atmoRing = makeMesh('globe_atmosphere_meridian', atmoGeo, matGlass, false);
    atmoRing.userData.allowFloat = true;
    tiltOffset.add(atmoRing);
    atmoGeo.dispose();

    // 4. Orbiting Telemetry Rings & Micro-Satellites (0..3)
    const ORBIT_CFGS = [
        { rOff: 0.052, tiltX: 0.42, tiltZ: 0.24, rpm: 14, bobHz: 0.65 },
        { rOff: 0.082, tiltX: -0.52, tiltZ: -0.34, rpm: -19, bobHz: 0.80 },
        { rOff: 0.108, tiltX: 0.18, tiltZ: -0.62, rpm: 24, bobHz: 0.95 }
    ];
    const satCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const satWingGeo = makeRoundedBox(0.054 * S, 0.007 * S, 0.020 * S, 0.002 * S, 2, 2.4);
    for (let i = 0; i < L.orbitCount; i++) {
        const cfg = ORBIT_CFGS[i];
        const rOrbit = L.rGlobe + cfg.rOff * S;
        const ringPivot = markNamedPart(mountPivotAtLocal(`ring_${i + 1}_pivot`, animGroup, [0, L.globeY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: cfg.rpm, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: cfg.bobHz }
        }));
        const ringTilt = makeOffsetGroup(ringPivot, `ring_${i + 1}_tilt_offset`, { rot: [cfg.tiltX, 0, cfg.tiltZ] });

        const trackGeo = new THREE.TorusGeometry(rOrbit, 0.0065 * S, 8, 32);
        const trackMesh = makeMesh(`globe_orbit_ring_${i + 1}`, trackGeo, i === 0 ? matMetal : matTrim);
        trackMesh.rotation.x = Math.PI * 0.5;
        trackMesh.userData.allowFloat = true;
        ringTilt.add(trackMesh);
        trackGeo.dispose();

        const satAng = i * 2.1 + 0.55;
        const sx = Math.cos(satAng) * rOrbit;
        const sz = Math.sin(satAng) * rOrbit;
        const satCore = makeMesh(`globe_satellite_core_${i + 1}`, satCoreGeo, matGlow, false);
        satCore.position.set(sx, 0, sz);
        satCore.userData.allowFloat = true;
        ringTilt.add(satCore);

        const satWing = makeMesh(`globe_satellite_panel_${i + 1}`, satWingGeo, matMetal);
        satWing.position.set(sx, 0, sz);
        satWing.rotation.y = -satAng;
        satWing.userData.allowFloat = true;
        ringTilt.add(satWing);
    }
    satCoreGeo.dispose();
    satWingGeo.dispose();

    // 5. Standard Showcase Socket & Analytical Colliders
    const labelY = frameStyle === 'c_arm' ? (L.topPodY + 0.14 * S) : (L.globeY + L.rGlobe + 0.16 * S);
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinthBase, { name: 'col_globe_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_globe_envelope', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
// Asset: resonance_disc | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'resonance_disc',
    name: 'Resonance Disc',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'energy_core', 'harmonic_resonator'],
    sceneTags: ['resonance', 'disc', 'relic', 'powerup', 'pickup', 'harmonic', 'scifi', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_cyan', options: ['astral_cyan', 'solar_brass', 'obsidian_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discRadius: { type: 'number', group: 'proportion', default: 0.155, min: 0.13, max: 0.19, step: 0.015 },
        finCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Astral Resonance Disc',
            values: { colorway: 'astral_cyan', accentColor: '', discRadius: 0.155, finCount: 6, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Tuning Disc',
            values: { colorway: 'solar_brass', accentColor: '', discRadius: 0.13, finCount: 4, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Harmonic Relic',
            values: { colorway: 'solar_brass', accentColor: '', discRadius: 0.19, finCount: 8, hasOrbitRing: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Active Night Resonance',
            values: { colorway: 'astral_cyan', accentColor: '#00E5FF', discRadius: 0.16, finCount: 6, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Obsidian Overdrive Disc',
            values: { colorway: 'obsidian_crimson', accentColor: '#FF3B6B', discRadius: 0.175, finCount: 8, hasOrbitRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['harmonic_tuning_prism', 'aether_capacitor_cell', 'sonic_wave_beacon', 'chronos_gyro_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_cyan', 'solar_brass', 'obsidian_crimson'], 'astral_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discRadius = clamp(options.discRadius, 0.13, 0.19, 0.155);
    const finCount = clampInt(options.finCount, 4, 8, 6);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, discRadius, finCount, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: colorway === 'obsidian_crimson' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        astral_cyan: { chassis: '#DCE4EE', trim: '#3A414A', metal: '#D4A24C', plinth: '#4A515C', glow: '#00E5FF', decalInk: '#2F6FD6' },
        solar_brass: { chassis: '#F2E7D3', trim: '#4A382B', metal: '#E0AE4C', plinth: '#525964', glow: '#FF9E2C', decalInk: '#B87624' },
        obsidian_crimson: { chassis: '#3C424D', trim: '#23272E', metal: '#B8C4D0', plinth: '#2E333B', glow: '#FF3B6B', decalInk: '#C93B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDisc = discRadius * S;
    const finLen = 0.032 * S;
    const plinthH = 0.048 * S;
    const discCenterY = plinthH + rDisc + 0.016 * S;
    const L = strictLayout({
        S,
        rDisc,
        rInnerPlate: rDisc * 0.72,
        rCoreHousing: rDisc * 0.29,
        rCoreCrystal: rDisc * 0.165,
        rCoreLens: rDisc * 0.215,
        discThick: 0.056 * S,
        plateThick: 0.036 * S,
        finLen,
        finCount,
        hasOrbitRing,
        plinthH,
        rPlinthBot: rDisc * 0.76,
        rPlinthTop: rDisc * 0.58,
        discCenterY,
        rOrbit: rDisc + finLen + 0.042 * S
    });

    const matChassis = makeMat('mat_disc_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.08, aoAxis: 'uniform'
    });
    const matTrim = makeMat('mat_disc_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.04, microKind: 'rubber', aoAxis: 'uniform'
    });
    const matMetal = makeMat('mat_disc_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'uniform'
    });
    const matPlinth = makeMat('mat_disc_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.06, microKind: 'stone'
    });
    const matGlass = makeMat('mat_disc_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_disc_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const drawWaveformDecal = (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = w * 0.018;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.014;
        ctx2d.beginPath();
        for (let i = 0; i <= 144; i++) {
            const a = (i / 144) * Math.PI * 2;
            const r = w * (0.34 + 0.032 * Math.sin(a * 12));
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.decalInk;
        ctx2d.lineWidth = w * 0.012;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.25, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.metal;
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const innerR = i % 3 === 0 ? w * 0.38 : w * 0.40;
            const outerR = w * 0.43;
            ctx2d.strokeStyle = i % 3 === 0 ? glowHex : '#A8B6C8';
            ctx2d.lineWidth = i % 3 === 0 ? w * 0.012 : w * 0.006;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * innerR, cy + Math.sin(a) * innerR);
            ctx2d.lineTo(cx + Math.cos(a) * outerR, cy + Math.sin(a) * outerR);
            ctx2d.stroke();
        }
    };

    const matDialDecal = makeCanvasDecal('mat_disc_waveform_decal', drawWaveformDecal, {
        size: 512, clipCircle: true, roughness: 0.30, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_disc_chassis) matByName.mat_disc_chassis.color.set(p.chassis);
        if (matByName.mat_disc_trim) matByName.mat_disc_trim.color.set(p.trim);
        if (matByName.mat_disc_metal) matByName.mat_disc_metal.color.set(p.metal);
        if (matByName.mat_disc_plinth) matByName.mat_disc_plinth.color.set(p.plinth);
        if (matByName.mat_disc_core) {
            matByName.mat_disc_core.color.set(g);
            setDayEmissive(matByName.mat_disc_core, g, 0.42);
            setNightEmissive(matByName.mat_disc_core, g, 1.55);
        }
        if (matByName.mat_disc_waveform_decal) {
            setDayEmissive(matByName.mat_disc_waveform_decal, g, 0.18);
            setNightEmissive(matByName.mat_disc_waveform_decal, g, 0.85);
        }
    });

    // 1. Acoustic Plinth & Twin Cradle Arms (Grounded at y = 0)
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot * 0.96, L.plinthH * 0.38],
        [L.rPlinthTop, L.plinthH * 0.78],
        [L.rPlinthTop * 0.88, L.plinthH],
        [0, L.plinthH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('disc_cradle_base', plinthGeo, matPlinth)));
    plinthGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinthTop * 0.84, L.plinthH * 0.72],
        [L.rPlinthTop * 1.05, L.plinthH * 0.76],
        [L.rPlinthTop * 1.05, L.plinthH * 0.96],
        [L.rPlinthTop * 0.84, L.plinthH * 1.02]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('disc_cradle_trim', plinthTrimGeo, matMetal)));
    plinthTrimGeo.dispose();

    const footGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.026 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`disc_plinth_foot_${i + 1}`, footGeo, matTrim);
        foot.position.set(Math.cos(a) * L.rPlinthBot * 0.84, 0.008 * S, Math.sin(a) * L.rPlinthBot * 0.84);
        foot.rotation.y = -a;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const cradleSaddle = makeMesh(
        'disc_cradle_saddle',
        makeRoundedBox(L.rDisc * 0.44, 0.036 * S, L.discThick * 1.24, 0.008 * S, 2, 2.3),
        matTrim
    );
    cradleSaddle.position.set(0, L.plinthH + 0.012 * S, 0);
    animGroup.add(markNamedPart(cradleSaddle));

    const armPts = [
        [0, -0.008 * S],
        [0.032 * S, -0.008 * S],
        [0.056 * S, 0.048 * S],
        [0.040 * S, 0.082 * S],
        [0.014 * S, 0.072 * S],
        [0.018 * S, 0.032 * S]
    ];
    const cradleArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.discThick * 0.72, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S }));
    const padGeo = makeRoundedBox(0.018 * S, 0.026 * S, L.discThick * 0.86, 0.004 * S, 2, 2.3);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const arm = markNamedPart(makeMesh(`disc_cradle_arm_${side}`, cradleArmGeo, matMetal));
        arm.position.set(sgn * L.rDisc * 0.34, L.plinthH - 0.004 * S, 0);
        if (sgn < 0) arm.rotation.y = Math.PI;
        animGroup.add(arm);

        const pad = makeMesh(`disc_cradle_pad_${side}`, padGeo, matTrim);
        pad.position.set(sgn * L.rDisc * 0.56, L.plinthH + 0.058 * S, 0);
        pad.rotation.z = sgn * 0.52;
        animGroup.add(pad);
    }
    cradleArmGeo.dispose();
    padGeo.dispose();

    // 2. Primary Resonance Disc Body (Outer Chassis + Stepped Inner Plate + Dual Decals)
    const halfT = L.discThick * 0.5;
    const outerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInnerPlate * 0.94, -halfT * 0.72],
        [L.rDisc * 0.90, -halfT],
        [L.rDisc, -halfT * 0.55],
        [L.rDisc, halfT * 0.55],
        [L.rDisc * 0.90, halfT],
        [L.rInnerPlate * 0.94, halfT * 0.72],
        [L.rInnerPlate * 0.94, -halfT * 0.72]
    ], 28));
    outerGeo.rotateX(Math.PI * 0.5);
    const outerChassis = markNamedPart(makeMesh('disc_outer_chassis', outerGeo, matChassis));
    outerChassis.position.set(0, L.discCenterY, 0);
    animGroup.add(outerChassis);
    outerGeo.dispose();

    const plateHalfT = L.plateThick * 0.5;
    const plateGeo = makeLatheProfile([
        [0, -plateHalfT],
        [L.rInnerPlate, -plateHalfT],
        [L.rInnerPlate * 1.03, -plateHalfT * 0.5],
        [L.rInnerPlate * 1.03, plateHalfT * 0.5],
        [L.rInnerPlate, plateHalfT],
        [0, plateHalfT]
    ], 24);
    plateGeo.rotateX(Math.PI * 0.5);
    const innerPlate = markNamedPart(makeMesh('disc_inner_plate', plateGeo, matTrim));
    innerPlate.position.set(0, L.discCenterY, 0);
    animGroup.add(innerPlate);
    plateGeo.dispose();

    const dialDiam = L.rInnerPlate * 1.76;
    mountSurfaceDecal('disc_front_waveform_decal', innerPlate, matDialDecal, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('disc_back_waveform_decal', innerPlate, matDialDecal, [dialDiam, dialDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Secondary Hardware: Radial Tuning Fins, Brass Clamps, Rivets & Acoustic Struts
    const finPts = [
        [-0.010 * S, -0.015 * S],
        [L.finLen, -0.009 * S],
        [L.finLen + 0.006 * S, 0],
        [L.finLen, 0.009 * S],
        [-0.010 * S, 0.015 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, L.discThick * 0.54, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }));
    const damperGeo = makeRoundedBox(0.012 * S, 0.022 * S, L.discThick * 0.76, 0.003 * S, 1, 2.4);
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2 + Math.PI / L.finCount;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const fin = markNamedPart(makeMesh(`disc_tuning_fin_${i + 1}`, finGeo, matMetal));
        fin.position.set(c * (L.rDisc - 0.006 * S), L.discCenterY + s * (L.rDisc - 0.006 * S), 0);
        fin.rotation.z = ang;
        animGroup.add(fin);

        const damper = makeMesh(`disc_fin_damper_${i + 1}`, damperGeo, matTrim);
        damper.position.set(c * (L.rDisc + 0.004 * S), L.discCenterY + s * (L.rDisc + 0.004 * S), 0);
        damper.rotation.z = ang;
        animGroup.add(damper);
    }
    finGeo.dispose();
    damperGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.020 * S, L.discThick * 1.18, 0.004 * S, 2, 2.3));
    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rMid = (L.rDisc + L.rInnerPlate) * 0.5;
        const clampMesh = makeMesh(`disc_rim_clamp_${i + 1}`, clampGeo, matMetal);
        clampMesh.position.set(c * rMid, L.discCenterY + s * rMid, 0);
        clampMesh.rotation.z = ang;
        animGroup.add(clampMesh);

        for (const [zTag, zSgn] of [['f', 1], ['b', -1]]) {
            const riv = makeMesh(`disc_clamp_rivet_${i + 1}_${zTag}`, rivetGeo, matChassis);
            riv.position.set(c * rMid, L.discCenterY + s * rMid, zSgn * (L.discThick * 0.59));
            animGroup.add(riv);
        }

        makeStrutBetween(
            `disc_acoustic_strut_${i + 1}`,
            [c * (L.rCoreHousing * 0.92), L.discCenterY + s * (L.rCoreHousing * 0.92), 0],
            [c * (L.rInnerPlate * 0.96), L.discCenterY + s * (L.rInnerPlate * 0.96), 0],
            0.007 * S,
            matMetal,
            { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    // 4. Focal Energy Core (core_pivot + Faceted Crystal + Dual Optical Domes)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.discCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const bezelHalfT = L.discThick * 0.58;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCoreLens * 0.88, -bezelHalfT],
        [L.rCoreHousing, -bezelHalfT * 0.82],
        [L.rCoreHousing * 1.06, 0],
        [L.rCoreHousing, bezelHalfT * 0.82],
        [L.rCoreLens * 0.88, bezelHalfT],
        [L.rCoreLens * 0.88, -bezelHalfT]
    ], 18));
    bezelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('disc_core_bezel', bezelGeo, matMetal)));
    bezelGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreCrystal, 0)), 0.14);
    crystalGeo.scale(1.0, 1.0, 1.35);
    corePivot.add(markNamedPart(makeMesh('disc_core_crystal', crystalGeo, matCore, false)));
    crystalGeo.dispose();

    const domeGeo = new THREE.SphereGeometry(L.rCoreLens, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52);
    for (const [tag, zSgn] of [['front', 1], ['back', -1]]) {
        const dome = markNamedPart(makeMesh(`disc_core_lens_${tag}`, domeGeo, matGlass, false));
        dome.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        dome.position.set(0, 0, zSgn * (bezelHalfT * 0.42));
        corePivot.add(dome);
    }
    domeGeo.dispose();

    // 5. Optional Counter-Rotating Harmonic Orbit Ring (ring_1_pivot)
    if (L.hasOrbitRing) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.discCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: {
                spinRpm: -24,
                spinAxis: 'y',
                bobAmpMeters: roleProfile.idleMotion ? roleProfile.idleMotion.bobAmpMeters * 0.4 : 0.015,
                bobHz: 0.75
            }
        }));
        const ringOffset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, 0.14] });
        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.0075 * S, 8, 28);
        orbitGeo.rotateX(Math.PI * 0.5);
        const orbitMesh = markNamedPart(makeMesh('disc_orbit_ring', orbitGeo, matMetal, false));
        orbitMesh.userData.allowFloat = true;
        ringOffset.add(orbitMesh);
        orbitGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.12);
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const nodeMesh = makeMesh(`disc_orbit_node_${i + 1}`, nodeGeo, matCore, false);
            nodeMesh.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            nodeMesh.userData.allowFloat = true;
            ringOffset.add(nodeMesh);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.discCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_core', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_resonance_disc_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
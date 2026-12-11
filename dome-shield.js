// Asset: dome_shield | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Tactical energy dome shield with dark-backing emitter base, counter-rotating MASK lattice, and single-shell BLEND barrier.

export const meta = {
    id: 'dome_shield',
    name: 'Tactical Energy Dome Shield',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defensive_barrier', 'rotary_emitter', 'night_beacon'],
    sceneTags: ['vfx', 'shield', 'dome', 'forcefield', 'scifi', 'tactical', 'barrier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_cyan', options: ['aegis_cyan', 'solar_barrier', 'void_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.55, step: 0.15 },
        domeHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.10 },
        pylonCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasApexCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Aegis Tactical Dome', values: { colorway: 'aegis_cyan', accentColor: '', radius: 1.15, domeHeight: 1.0, pylonCount: 6, hasApexCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Field Bubble', values: { colorway: 'solar_barrier', accentColor: '', radius: 0.85, domeHeight: 0.80, pylonCount: 4, hasApexCrown: false, nightMode: false } },
        grand_max: { label: 'Grand Void Citadel Dome', values: { colorway: 'void_violet', accentColor: '', radius: 1.55, domeHeight: 1.20, pylonCount: 8, hasApexCrown: true, nightMode: false } },
        night_or_state: { label: 'Night Overcharge Shield', values: { colorway: 'aegis_cyan', accentColor: '#00E5FF', radius: 1.20, domeHeight: 1.05, pylonCount: 6, hasApexCrown: true, nightMode: true } },
        alt_silhouette: { label: 'Wide Solar Bunker', values: { colorway: 'solar_barrier', accentColor: '#FF9E2C', radius: 1.35, domeHeight: 0.85, pylonCount: 8, hasApexCrown: false, nightMode: false } }
    },
    relatedAssets: ['tactical_shield_pylon', 'plasma_emp_grenade', 'holo_command_beacon', 'energy_barricade_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeShockwaveRingGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_cyan', 'solar_barrier', 'void_violet'], 'aegis_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.85, 1.55, 1.15);
    const domeHeight = clamp(options.domeHeight, 0.75, 1.25, 1.0);
    const pylonCount = clampInt(options.pylonCount, 4, 8, 6);
    const hasApexCrown = options.hasApexCrown !== undefined ? Boolean(options.hasApexCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, domeHeight, pylonCount, hasApexCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        aegis_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#009DFF', '#0B254E'],
            glow: '#00E5FF',
            hull: '#485466',
            iron: '#2C333E',
            trim: '#D4A24C'
        },
        solar_barrier: {
            ramp: ['#FFFFFF', '#FFF0A8', '#FF9E2C', '#5C2C06'],
            glow: '#FF9E2C',
            hull: '#5A5044',
            iron: '#342E28',
            trim: '#E0B25C'
        },
        void_violet: {
            ramp: ['#FFF0FF', '#E2A6FF', '#9B3DFF', '#23094A'],
            glow: '#C259FF',
            hull: '#3E3A54',
            iron: '#252136',
            trim: '#B8C4D0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rDome: radius,
        domeScaleY: domeHeight,
        domeTopY: radius * domeHeight,
        rBaseOuter: radius * 1.04,
        rBaseInner: radius * 0.86,
        rCoreHousing: radius * 0.28,
        rCoreCap: radius * 0.21,
        coreHousingH: 0.14 * radius,
        coreY: 0.36 * radius * domeHeight,
        rPylonOrbit: radius * 0.96,
        rShardOrbit: radius * 0.78,
        rApexRing: radius * 0.26,
        apexY: radius * domeHeight * 0.96
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texLattice = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texWave = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: '#141922', roughness: 0.90, metalness: 0.04, aoAxis: 'radial_y'
    });
    const matHull = makeMat('mat_emitter_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_emitter_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matTrim = makeMat('mat_emitter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRuneMask = makeMat('mat_dome_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLatticeMask = makeMat('mat_dome_lattice_mask', 'emissive_core', {
        color: '#FFFFFF', map: texLattice, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matWaveMask = makeMat('mat_dome_wave_mask', 'emissive_core', {
        color: '#FFFFFF', map: texWave, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_dome_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matDomeHalo = makeMat('mat_dome_halo_blend', 'glass_clear', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.52,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.52, nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matHubDecal = makeCanvasDecal('mat_emitter_hub_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#18202C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * w * 0.30;
            const py = cy + Math.sin(a) * w * 0.30;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AEGIS', cx, cy, w * 0.48);
    }, {
        size: 256, clipCircle: true, alphaTest: 0.35, roughness: 0.24, metalness: 0.1,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.0, nightUseAccent: true
    });

    registerMaterialEffect(matLatticeMask, {
        scrollUV: [0.22, -0.55],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: [0.78, 1.28]
    });
    registerMaterialEffect(matWaveMask, {
        scrollUV: [0.40, 0],
        pulseHz: 1.75,
        pulseAmpRange: [0.72, 1.32]
    });
    registerMaterialEffect(matDomeHalo, {
        pulseHz: 1.1,
        pulseAmpRange: [0.85, 1.20]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_emitter_hull) matByName.mat_emitter_hull.color.set(p.hull);
        if (matByName.mat_emitter_iron) matByName.mat_emitter_iron.color.set(p.iron);
        if (matByName.mat_emitter_trim) matByName.mat_emitter_trim.color.set(p.trim);
        if (matByName.mat_dome_halo_blend) matByName.mat_dome_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_dome_rune_mask', 0.80, 1.55],
            ['mat_dome_lattice_mask', 0.72, 1.45],
            ['mat_dome_wave_mask', 0.78, 1.50],
            ['mat_dome_core_solid', 0.95, 1.75],
            ['mat_dome_halo_blend', 0.52, 1.10],
            ['mat_emitter_hub_decal', 0.45, 1.00]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Grounded Dark-Backing Plinth & Central Projector Hub
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rBaseOuter * 1.05, 0], [L.rBaseOuter * 1.05, 0.012],
        [L.rBaseOuter * 1.01, 0.016], [0, 0.014]
    ], lodSeg(28, 16));
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const outerRimGeo = makeLatheProfile([
        [L.rBaseInner, 0.008], [L.rBaseOuter, 0.008], [L.rBaseOuter, 0.050],
        [L.rBaseOuter - 0.024, 0.068], [L.rBaseInner + 0.024, 0.068], [L.rBaseInner, 0.048], [L.rBaseInner, 0.008]
    ], lodSeg(28, 16));
    const outerRim = markNamedPart(makeMesh('emitter_outer_rim', outerRimGeo, matIron));
    animGroup.add(outerRim);
    outerRimGeo.dispose();

    const coreHousingGeo = makeLatheProfile([
        [0, 0.008], [L.rCoreHousing, 0.008], [L.rCoreHousing, 0.065 * L.rDome],
        [L.rCoreCap * 1.14, 0.115 * L.rDome], [L.rCoreCap, L.coreHousingH], [0, L.coreHousingH]
    ], lodSeg(24, 14));
    const coreHousing = markNamedPart(makeMesh('emitter_core_housing', coreHousingGeo, matHull));
    animGroup.add(coreHousing);
    coreHousingGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rCoreHousing * 0.94, 0.050 * L.rDome], [L.rCoreHousing * 1.06, 0.050 * L.rDome],
        [L.rCoreHousing * 1.06, 0.078 * L.rDome], [L.rCoreHousing * 0.94, 0.078 * L.rDome],
        [L.rCoreHousing * 0.94, 0.050 * L.rDome]
    ], lodSeg(24, 14));
    const collarTrim = makeMesh('emitter_collar_trim', collarGeo, matTrim);
    animGroup.add(collarTrim);
    collarGeo.dispose();

    mountSurfaceDecal('emitter_hub_decal', coreHousing, matHubDecal, [L.rCoreCap * 1.72, L.rCoreCap * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Asymmetric rear-left diagnostic capacitor pod (back_34 / top_down silhouette detail)
    const diagAng = Math.PI * 1.25;
    const diagX = Math.cos(diagAng) * (L.rBaseOuter * 0.98);
    const diagZ = Math.sin(diagAng) * (L.rBaseOuter * 0.98);
    const diagPodGeo = makeRoundedBox(0.14 * L.rDome, 0.11 * L.rDome, 0.16 * L.rDome, 0.022 * L.rDome, { smoothness: 2.3 });
    const diagPod = markNamedPart(makeMesh('diag_capacitor_pod', diagPodGeo, matHull));
    diagPod.position.set(diagX, 0.055 * L.rDome, diagZ);
    diagPod.rotation.y = -diagAng;
    animGroup.add(diagPod);
    diagPodGeo.dispose();

    const diagTipPos = [diagX * 1.04, 0.24 * L.rDome, diagZ * 1.04];
    makeStrutBetween('diag_antenna_strut', [diagX, 0.08 * L.rDome, diagZ], diagTipPos, [0.014 * L.rDome, 0.009 * L.rDome], matIron, {
        embed: 0.015, radialSeg: 8, parent: animGroup
    });
    const diagBeaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * L.rDome, 0)));
    const diagBeacon = makeMesh('diag_beacon_tip', diagBeaconGeo, matCoreSolid, false);
    diagBeacon.position.set(diagTipPos[0], diagTipPos[1], diagTipPos[2]);
    animGroup.add(diagBeacon);
    diagBeaconGeo.dispose();

    // 2. Perimeter Anchor Pylons & Struts (Driven by pylonCount)
    const pylonBodyGeo = makeRoundedBox(0.13 * L.rDome, 0.18 * L.rDome, 0.16 * L.rDome, 0.024 * L.rDome, { smoothness: 2.25, taper: 0.78 });
    const pylonCapGeo = makeRoundedBox(0.085 * L.rDome, 0.052 * L.rDome, 0.095 * L.rDome, 0.014 * L.rDome, { smoothness: 2.2 });
    const pylonLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * L.rDome, 0)));
    for (let i = 0; i < pylonCount; i++) {
        const ang = (i / pylonCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const px = cosA * L.rPylonOrbit;
        const pz = sinA * L.rPylonOrbit;

        const pBody = makeMesh(`pylon_body_${i + 1}`, pylonBodyGeo, matHull);
        pBody.position.set(px, 0.085 * L.rDome, pz);
        pBody.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pBody);

        const pCap = makeMesh(`pylon_cap_${i + 1}`, pylonCapGeo, matTrim);
        pCap.position.set(px * 0.96, 0.185 * L.rDome, pz * 0.96);
        pCap.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pCap);

        const pLens = makeMesh(`pylon_emitter_lens_${i + 1}`, pylonLensGeo, matCoreSolid, false);
        pLens.position.set(px * 0.92, 0.205 * L.rDome, pz * 0.92);
        animGroup.add(pLens);

        makeStrutBetween(
            `pylon_conduit_${i + 1}`,
            [cosA * L.rCoreHousing * 0.92, 0.042 * L.rDome, sinA * L.rCoreHousing * 0.92],
            [cosA * L.rBaseInner * 1.02, 0.036 * L.rDome, sinA * L.rBaseInner * 1.02],
            [0.018 * L.rDome, 0.016 * L.rDome],
            matIron,
            { embed: 0.016, radialSeg: 8, parent: animGroup }
        );
    }
    pylonBodyGeo.dispose();
    pylonCapGeo.dispose();
    pylonLensGeo.dispose();

    // 3. Outer Counter-Rotating Ground Projector Ring & Stabilizer Shards
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const groundDiscGeo = new THREE.RingGeometry(L.rCoreHousing * 1.10, L.rBaseInner * 0.98, lodSeg(32, 18));
    groundDiscGeo.rotateX(-Math.PI * 0.5);
    const groundDisc = makeMesh('vfx_ground_rune_disc', groundDiscGeo, matRuneMask, false);
    groundDisc.userData.allowFloat = true;
    ringOuterPivot.add(groundDisc);
    groundDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * L.rDome, 0)));
    for (let i = 0; i < pylonCount; i++) {
        const ang = (i / pylonCount) * Math.PI * 2 + Math.PI / pylonCount;
        const sh = makeMesh(`vfx_orbit_shard_${i + 1}`, shardGeo, matIron);
        sh.position.set(
            Math.cos(ang) * L.rShardOrbit,
            (0.28 + (i % 2) * 0.16) * L.domeTopY,
            Math.sin(ang) * L.rShardOrbit
        );
        sh.rotation.set(0.32, ang, 0.22);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    // 4. Inner Counter-Rotating MASK Lattice Dome & Sector-Split Barrier Waves
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.045, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.75 }
    }));
    const latticeGeo = new THREE.SphereGeometry(L.rDome * 0.96, lodSeg(26, 16), lodSeg(14, 8), 0, Math.PI * 2, 0, Math.PI * 0.5);
    latticeGeo.scale(1, L.domeScaleY, 1);
    const latticeMesh = markNamedPart(makeMesh('vfx_dome_lattice', latticeGeo, matLatticeMask, false));
    latticeMesh.userData.allowFloat = true;
    ringInnerPivot.add(latticeMesh);
    latticeGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const waveGeo = makeShockwaveRingGeo(L.rBaseInner * 0.92, L.rBaseOuter * 0.99, 0.14 * L.rDome, {
            arcDeg: 100, startDeg: a * 120, waveCount: 3
        });
        const waveMesh = makeMesh(`vfx_base_wave_arc_${a + 1}`, waveGeo, matWaveMask, false);
        waveMesh.position.y = 0.05 * L.rDome;
        waveMesh.userData.allowFloat = true;
        ringInnerPivot.add(waveMesh);
        waveGeo.dispose();
    }

    // 5. Single Outer BLEND Volumetric Barrier Shell (Strict <= 1 BLEND Shell for Zero glTF Sort Popping)
    const haloDomeGeo = new THREE.SphereGeometry(L.rDome, lodSeg(30, 18), lodSeg(16, 10), 0, Math.PI * 2, 0, Math.PI * 0.5);
    haloDomeGeo.scale(1, L.domeScaleY, 1);
    const haloDomeMesh = markNamedPart(makeMesh('vfx_dome_halo', haloDomeGeo, matDomeHalo, false));
    haloDomeMesh.position.y = 0.045;
    haloDomeMesh.userData.allowFloat = true;
    animGroup.add(haloDomeMesh);
    haloDomeGeo.dispose();

    // 6. Standard Energy Core Node (core_pivot) + Orbiting Energy Motes
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.95 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.16 * L.rDome, 1)));
    const coreMesh = markNamedPart(makeMesh('vfx_core_crystal', coreGeo, matCoreSolid, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * L.rDome, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * 0.28 * L.rDome,
            (m % 2 === 0 ? 0.10 : -0.10) * L.rDome,
            Math.sin(ma) * 0.28 * L.rDome
        );
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 7. Floating Apex Emitter Crown & Branched Energy Conduits (hasApexCrown)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.apexY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.05, 0.05] },
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));
    const apexCapGeo = makeLatheProfile([
        [0, 0], [L.rApexRing * 0.42, 0], [L.rApexRing * 0.50, 0.035 * L.rDome],
        [L.rApexRing * 0.28, 0.068 * L.rDome], [0, 0.072 * L.rDome]
    ], lodSeg(18, 12));
    const apexCap = markNamedPart(makeMesh('vfx_apex_cap', apexCapGeo, matTrim));
    apexCap.userData.allowFloat = true;
    floatPivot.add(apexCap);
    apexCapGeo.dispose();

    if (hasApexCrown) {
        const crownRingGeo = makeLatheProfile([
            [L.rApexRing * 0.86, 0.010], [L.rApexRing * 1.06, 0.010],
            [L.rApexRing * 1.06, 0.044 * L.rDome], [L.rApexRing * 0.86, 0.044 * L.rDome],
            [L.rApexRing * 0.86, 0.010]
        ], lodSeg(22, 14));
        const crownRing = markNamedPart(makeMesh('vfx_apex_crown_ring', crownRingGeo, matHull));
        crownRing.userData.allowFloat = true;
        floatPivot.add(crownRing);
        crownRingGeo.dispose();

        for (let c = 0; c < 3; c++) {
            const cArcGeo = makeShockwaveRingGeo(L.rApexRing * 1.08, L.rApexRing * 1.48, 0.065 * L.rDome, {
                arcDeg: 95, startDeg: c * 120 + 15, waveCount: 2
            });
            const cArc = makeMesh(`vfx_apex_aura_arc_${c + 1}`, cArcGeo, matWaveMask, false);
            cArc.position.y = 0.018 * L.rDome;
            cArc.userData.allowFloat = true;
            floatPivot.add(cArc);
            cArcGeo.dispose();

            const boltAng = (c / 3) * Math.PI * 2;
            const boltGeo = makeLightningBoltGeo(
                [Math.cos(boltAng) * 0.14 * L.rDome, L.coreY + 0.08 * L.rDome, Math.sin(boltAng) * 0.14 * L.rDome],
                [Math.cos(boltAng) * L.rApexRing * 0.90, L.apexY + 0.01 * L.rDome, Math.sin(boltAng) * L.rApexRing * 0.90],
                { segments: 7, jaggedness: 0.07 * L.rDome, radius: 0.014 * L.rDome, branches: 1, seed: 101 + c * 17 }
            );
            const boltMesh = makeMesh(`vfx_energy_conduit_arc_${c + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            animGroup.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([backing, outerRim, coreHousing], { name: 'col_emitter_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(haloDomeMesh, { name: 'col_dome_barrier', type: 'sphere', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
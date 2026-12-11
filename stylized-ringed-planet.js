// Asset: stylized_ringed_planet | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi ringed planet orrery showcase with tilted brass meridian cradle,
// sculpted continents, clouds, translucent ring bands, orbiting moons, and telemetry plaque.

export const meta = {
    id: 'stylized_ringed_planet',
    name: 'Stylized Ringed Planet',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'science_orrery'],
    sceneTags: ['planet', 'space', 'astronomy', 'orrery', 'science', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_azure', options: ['terran_azure', 'saturn_amber', 'nebula_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        planetRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.30, max: 0.42, step: 0.03 },
        moonCount: { type: 'integer', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasRingSystem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terran Azure Orrery',
            values: { colorway: 'terran_azure', accentColor: '', planetRadius: 0.36, moonCount: 2, hasRingSystem: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Amber World',
            values: { colorway: 'saturn_amber', accentColor: '', planetRadius: 0.30, moonCount: 0, hasRingSystem: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ringed Giant',
            values: { colorway: 'saturn_amber', accentColor: '', planetRadius: 0.42, moonCount: 2, hasRingSystem: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Nebula Telemetry',
            values: { colorway: 'nebula_violet', accentColor: '#00E5FF', planetRadius: 0.36, moonCount: 1, hasRingSystem: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ringless Terran Moon',
            values: { colorway: 'terran_azure', accentColor: '#FF9E2C', planetRadius: 0.39, moonCount: 1, hasRingSystem: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['celestial_armillary_sphere', 'orbital_space_telescope', 'solar_system_orrery_desk', 'holo_star_chart_globe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_azure', 'saturn_amber', 'nebula_violet'], 'terran_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const planetRadius = clamp(options.planetRadius, 0.30, 0.42, 0.36);
    const moonCount = clampInt(options.moonCount, 0, 2, 2);
    const hasRingSystem = options.hasRingSystem !== undefined ? Boolean(options.hasRingSystem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, planetRadius, moonCount, hasRingSystem, nightMode, scale: S });

    const PALETTES = {
        terran_azure: {
            ocean: '#2F6FD6', land: '#56A846', cloud: '#FFF6E5',
            metal: '#D4A24C', plinth: '#252A34', ring: '#8FD3F4', glow: '#00E5FF', label: 'TERRA-04'
        },
        saturn_amber: {
            ocean: '#D99B52', land: '#B56B38', cloud: '#FFF1D6',
            metal: '#C99A44', plinth: '#2B2420', ring: '#E2C285', glow: '#FF9E2C', label: 'KRONOS-06'
        },
        nebula_violet: {
            ocean: '#5A46A8', land: '#8F5BC7', cloud: '#EEF5FB',
            metal: '#B8C4D0', plinth: '#1E2230', ring: '#9FE8FF', glow: '#FF3B6B', label: 'LYRA-09'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rPlanet = planetRadius * S;
    const plinthH = 0.16 * S;
    const stemH = 0.20 * S;
    const rMeridian = rPlanet + 0.085 * S;
    const planetY = plinthH + stemH + rMeridian - 0.02 * S;

    const L = strictLayout({
        S,
        rPlinth: 0.36 * S,
        plinthH,
        stemH,
        rPlanet,
        rMeridian,
        planetY,
        tiltX: 0.14,
        tiltZ: -0.32,
        rRingIn0: rPlanet * 1.32,
        rRingOut0: rPlanet * 1.60,
        rRingIn1: rPlanet * 1.68,
        rRingOut1: rPlanet * 1.92,
        rMoon0: 0.068 * S,
        rMoon1: 0.048 * S,
        moonCount,
        hasRingSystem
    });

    const matOcean = makeMat('mat_planet_ocean', 'primary_surface', {
        color: pal.ocean, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55, aoMode: 'warm'
    });
    const matLand = makeMat('mat_planet_land', 'stone_mineral', {
        color: pal.land, roughness: 0.86, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matCloud = makeMat('mat_planet_cloud', 'cloth_accent', {
        color: pal.cloud, roughness: 0.62, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_orrery_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_plinth_base', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matRing = makeMat('mat_ring_band', 'glass_clear', {
        color: pal.ring, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_celestial_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_planet_ocean) matByName.mat_planet_ocean.color.set(p.ocean);
        if (matByName.mat_planet_land) matByName.mat_planet_land.color.set(p.land);
        if (matByName.mat_planet_cloud) matByName.mat_planet_cloud.color.set(p.cloud);
        if (matByName.mat_orrery_brass) matByName.mat_orrery_brass.color.set(p.metal);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_ring_band) matByName.mat_ring_band.color.set(p.ring);
        if (matByName.mat_celestial_glow) {
            matByName.mat_celestial_glow.color.set(g);
            setDayEmissive(matByName.mat_celestial_glow, g, 0.30);
            setNightEmissive(matByName.mat_celestial_glow, g, 1.55);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, 0.032 * S],
        [L.rPlinth * 0.92, 0.055 * S],
        [L.rPlinth * 0.84, 0.068 * S],
        [L.rPlinth * 0.80, L.plinthH - 0.026 * S],
        [L.rPlinth * 0.72, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinth = markNamedPart(makeMesh('planet_plinth_base', plinthGeo, matPlinth));
    animGroup.add(plinth);

    const plinthCollarGeo = makeLatheProfile([
        [L.rPlinth * 0.82, 0.056 * S],
        [L.rPlinth * 0.90, 0.060 * S],
        [L.rPlinth * 0.90, 0.084 * S],
        [L.rPlinth * 0.82, 0.088 * S],
        [L.rPlinth * 0.82, 0.056 * S]
    ], 24);
    animGroup.add(makeMesh('planet_plinth_collar', plinthCollarGeo, matBrass));

    const footGeo = makeRoundedBox(0.095 * S, 0.034 * S, 0.11 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const foot = makeMesh(`planet_plinth_foot_${i}`, footGeo, matBrass);
        foot.position.set(Math.sin(ang) * (L.rPlinth * 0.86), 0.017 * S, Math.cos(ang) * (L.rPlinth * 0.86));
        foot.rotation.y = ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh('planet_plaque_bezel', makeRoundedBox(0.28 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, 2.55), matBrass));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.012 * S, [0, 0.008 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_planet_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.label, 38, h * 0.42, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(38, h * 0.70, w * 0.46, 14);
        ctx2d.beginPath();
        ctx2d.arc(w - 64, h * 0.50, 26, 0, Math.PI * 2);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w - 64, h * 0.50, 9, 0, Math.PI * 2);
        ctx2d.fillStyle = glowHex;
        ctx2d.fill();
    }, {
        width: 512, height: 176,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('planet_plaque_face', plaqueBezel, matPlaque, [0.236 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearConsole = makeMesh('planet_rear_console', makeRecessedPanel(0.22 * S, 0.088 * S, 0.042 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matPlinth);
    mountOnBounds(rearConsole, plinth, '-z', 0.012 * S, [0, 0.006 * S, 0], animGroup);
    const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 8);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`planet_rear_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
        bolt.position.set(sx * 0.082 * S, L.plinthH * 0.52, -(L.rPlinth + 0.018 * S));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const stemGeo = makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [0.095 * S, L.plinthH - 0.015 * S],
        [0.085 * S, L.plinthH + 0.025 * S],
        [0.052 * S, L.plinthH + L.stemH * 0.45],
        [0.046 * S, L.plinthH + L.stemH * 0.78],
        [0.072 * S, L.plinthH + L.stemH + 0.015 * S],
        [0, L.plinthH + L.stemH + 0.015 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('planet_orrery_stem', stemGeo, matBrass)));

    const stemCollarBot = makeMesh('planet_stem_collar_bot', makeLatheProfile([
        [0, L.plinthH - 0.005 * S],
        [0.125 * S, L.plinthH - 0.005 * S],
        [0.125 * S, L.plinthH + 0.026 * S],
        [0.092 * S, L.plinthH + 0.036 * S],
        [0, L.plinthH + 0.036 * S]
    ], 20), matPlinth);
    const stemCollarTop = makeMesh('planet_stem_collar_top', makeLatheProfile([
        [0, L.plinthH + L.stemH - 0.032 * S],
        [0.082 * S, L.plinthH + L.stemH - 0.032 * S],
        [0.088 * S, L.plinthH + L.stemH - 0.010 * S],
        [0.068 * S, L.plinthH + L.stemH + 0.006 * S],
        [0, L.plinthH + L.stemH + 0.006 * S]
    ], 20), matPlinth);
    animGroup.add(stemCollarBot, stemCollarTop);

    const tiltEuler = new THREE.Euler(L.tiltX, 0, L.tiltZ, 'XYZ');
    const poleDir = new THREE.Vector3(0, 1, 0).applyEuler(tiltEuler).normalize();
    const arcBackDir = new THREE.Vector3(0, 0, -1).applyEuler(tiltEuler).normalize();
    const arcPts = [];
    const arcSegs = 22;
    for (let i = 0; i <= arcSegs; i++) {
        const theta = -Math.PI * 0.56 + (i / arcSegs) * (Math.PI * 1.12);
        const p = new THREE.Vector3(0, L.planetY, 0)
            .addScaledVector(poleDir, Math.sin(theta) * L.rMeridian)
            .addScaledVector(arcBackDir, Math.cos(theta) * L.rMeridian);
        arcPts.push([p.x, p.y, p.z]);
    }
    const meridianGeo = makeTaperedTube(arcPts, 0.024 * S, 28, 10, {
        profile: 'strap', aspect: 0.52, widthHint: [1, 0, 0], capEnds: true
    });
    const meridianArc = markNamedPart(makeMesh('planet_meridian_arc', meridianGeo, matBrass));
    animGroup.add(meridianArc);

    const cradleBridgeStart = [0, L.plinthH + L.stemH - 0.01 * S, 0];
    const cradleBridgeEnd = [arcPts[0][0], arcPts[0][1], arcPts[0][2]];
    makeStrutBetween('planet_cradle_bracket', cradleBridgeStart, cradleBridgeEnd, [0.034 * S, 0.024 * S], matBrass, {
        embed: 0.02 * S, radialSeg: 10, parent: animGroup
    });

    const studGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const idx = 4 + i * 4;
        const pt = arcPts[idx];
        const stud = makeMesh(`planet_meridian_stud_${i}`, studGeo, matBrass);
        stud.position.set(pt[0] + arcBackDir.x * 0.012 * S, pt[1] + arcBackDir.y * 0.012 * S, pt[2] + arcBackDir.z * 0.012 * S);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const northArcPt = new THREE.Vector3(0, L.planetY, 0).addScaledVector(poleDir, L.rMeridian);
    const southArcPt = new THREE.Vector3(0, L.planetY, 0).addScaledVector(poleDir, -L.rMeridian);
    const northGlobePt = new THREE.Vector3(0, L.planetY, 0).addScaledVector(poleDir, L.rPlanet * 0.88);
    const southGlobePt = new THREE.Vector3(0, L.planetY, 0).addScaledVector(poleDir, -L.rPlanet * 0.88);

    makeStrutBetween('planet_axis_pin_n', [northArcPt.x, northArcPt.y, northArcPt.z], [northGlobePt.x, northGlobePt.y, northGlobePt.z], 0.014 * S, matBrass, {
        embed: 0.022 * S, radialSeg: 10, parent: animGroup
    });
    makeStrutBetween('planet_axis_pin_s', [southArcPt.x, southArcPt.y, southArcPt.z], [southGlobePt.x, southGlobePt.y, southGlobePt.z], 0.016 * S, matBrass, {
        embed: 0.022 * S, radialSeg: 10, parent: animGroup
    });

    const capGeo = makeLatheProfile([
        [0, -0.018 * S],
        [0.036 * S, -0.018 * S],
        [0.038 * S, 0.008 * S],
        [0.022 * S, 0.024 * S],
        [0, 0.028 * S]
    ], 14);
    const northCap = makeMesh('planet_pole_cap_n', capGeo, matBrass);
    northCap.position.copy(northArcPt);
    northCap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), poleDir);
    const southCap = makeMesh('planet_pole_cap_s', capGeo, matBrass);
    southCap.position.copy(southArcPt);
    southCap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), poleDir.clone().negate());
    animGroup.add(northCap, southCap);
    capGeo.dispose();

    const poleJewel = makeMesh('planet_pole_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matGlow, false);
    poleJewel.position.copy(northArcPt).addScaledVector(poleDir, 0.042 * S);
    animGroup.add(poleJewel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.planetY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const planetTiltOffset = makeOffsetGroup(corePivot, 'planet_tilt_offset', { rot: [L.tiltX, 0, L.tiltZ] });

    const globeGeo = makeSmoothBlob(L.rPlanet, { wSeg: 28, hSeg: 20, amp: 0.006 * S, freq: 2.2, seed: 17 });
    const planetGlobe = markNamedPart(makeMesh('planet_globe_shell', globeGeo, matOcean));
    planetTiltOffset.add(planetGlobe);

    const continentSpecs = [
        { az: 18, el: 16, r: 0.145 * S, sy: 0.42, seed: 31 },
        { az: -42, el: -18, r: 0.130 * S, sy: 0.40, seed: 47 },
        { az: 112, el: 22, r: 0.155 * S, sy: 0.44, seed: 63 },
        { az: 196, el: -12, r: 0.140 * S, sy: 0.42, seed: 79 },
        { az: -125, el: 28, r: 0.125 * S, sy: 0.40, seed: 91 },
        { az: 58, el: -36, r: 0.110 * S, sy: 0.38, seed: 103 }
    ];
    for (let i = 0; i < continentSpecs.length; i++) {
        const c = continentSpecs[i];
        const azR = THREE.MathUtils.degToRad(c.az);
        const elR = THREE.MathUtils.degToRad(c.el);
        const dir = new THREE.Vector3(
            Math.cos(elR) * Math.sin(azR),
            Math.sin(elR),
            Math.cos(elR) * Math.cos(azR)
        ).normalize();
        const contGeo = makeSmoothBlob(c.r, { wSeg: 14, hSeg: 10, amp: 0.018 * S, freq: 2.8, scaleX: 1.15, scaleY: c.sy, scaleZ: 0.92, seed: c.seed });
        const contMesh = makeMesh(`planet_continent_${i}`, contGeo, matLand);
        contMesh.position.copy(dir).multiplyScalar(L.rPlanet - c.r * c.sy * 0.62);
        contMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        planetTiltOffset.add(contMesh);
    }

    const polarCapGeo = makeSmoothBlob(L.rPlanet * 0.42, { wSeg: 16, hSeg: 10, amp: 0.008 * S, freq: 2.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 23 });
    const polarCapN = makeMesh('planet_polar_cap_n', polarCapGeo, matCloud);
    polarCapN.position.set(0, L.rPlanet * 0.87, 0);
    const polarCapS = makeMesh('planet_polar_cap_s', polarCapGeo, matCloud);
    polarCapS.position.set(0, -L.rPlanet * 0.86, 0);
    polarCapS.rotation.x = Math.PI;
    planetTiltOffset.add(polarCapN, polarCapS);
    polarCapGeo.dispose();

    const peakSpecs = [
        { az: 24, el: 20, h: 0.058 * S, r: 0.036 * S },
        { az: 192, el: -8, h: 0.052 * S, r: 0.032 * S }
    ];
    for (let i = 0; i < peakSpecs.length; i++) {
        const pk = peakSpecs[i];
        const azR = THREE.MathUtils.degToRad(pk.az);
        const elR = THREE.MathUtils.degToRad(pk.el);
        const dir = new THREE.Vector3(
            Math.cos(elR) * Math.sin(azR),
            Math.sin(elR),
            Math.cos(elR) * Math.cos(azR)
        ).normalize();
        const peakGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(pk.r, pk.h, 6)));
        const peakMesh = makeMesh(`planet_mountain_peak_${i}`, peakGeo, matLand);
        peakMesh.position.copy(dir).multiplyScalar(L.rPlanet + pk.h * 0.22);
        peakMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        planetTiltOffset.add(peakMesh);
    }

    const cloudSpecs = [
        { az: -16, el: 34, w: 0.095 * S, seed: 131 },
        { az: 78, el: -10, w: 0.105 * S, seed: 149 },
        { az: -156, el: 18, w: 0.092 * S, seed: 163 },
        { az: 148, el: -38, w: 0.085 * S, seed: 179 }
    ];
    for (let i = 0; i < cloudSpecs.length; i++) {
        const cl = cloudSpecs[i];
        const azR = THREE.MathUtils.degToRad(cl.az);
        const elR = THREE.MathUtils.degToRad(cl.el);
        const dir = new THREE.Vector3(
            Math.cos(elR) * Math.sin(azR),
            Math.sin(elR),
            Math.cos(elR) * Math.cos(azR)
        ).normalize();
        const cloudGeo = makeSmoothBlob(cl.w, { wSeg: 12, hSeg: 8, amp: 0.012 * S, freq: 3.1, scaleX: 1.35, scaleY: 0.34, scaleZ: 0.72, seed: cl.seed });
        const cloudMesh = makeMesh(`planet_cloud_puff_${i}`, cloudGeo, matCloud);
        cloudMesh.position.copy(dir).multiplyScalar(L.rPlanet + 0.036 * S);
        cloudMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        cloudMesh.userData.allowFloat = true;
        planetTiltOffset.add(cloudMesh);
    }

    const beaconSpecs = [
        { az: 12, el: 12 },
        { az: 118, el: 20 },
        { az: -120, el: 24 }
    ];
    const beaconGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (let i = 0; i < beaconSpecs.length; i++) {
        const b = beaconSpecs[i];
        const azR = THREE.MathUtils.degToRad(b.az);
        const elR = THREE.MathUtils.degToRad(b.el);
        const dir = new THREE.Vector3(
            Math.cos(elR) * Math.sin(azR),
            Math.sin(elR),
            Math.cos(elR) * Math.cos(azR)
        ).normalize();
        const beacon = makeMesh(`planet_city_beacon_${i}`, beaconGeo, matGlow, false);
        beacon.position.copy(dir).multiplyScalar(L.rPlanet + 0.014 * S);
        planetTiltOffset.add(beacon);
    }
    beaconGeo.dispose();

    if (L.hasRingSystem) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.planetY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [L.tiltX, 0, L.tiltZ] });

        const ringInnerGeo = makeLatheProfile([
            [L.rRingIn0, -0.006 * S],
            [L.rRingOut0, -0.005 * S],
            [L.rRingOut0 + 0.006 * S, 0],
            [L.rRingOut0, 0.005 * S],
            [L.rRingIn0, 0.006 * S],
            [L.rRingIn0 - 0.005 * S, 0],
            [L.rRingIn0, -0.006 * S]
        ], 36);
        const ringInner = markNamedPart(makeMesh('planet_ring_inner', ringInnerGeo, matRing, false));
        ringInner.userData.allowFloat = true;

        const ringOuterGeo = makeLatheProfile([
            [L.rRingIn1, -0.005 * S],
            [L.rRingOut1, -0.004 * S],
            [L.rRingOut1 + 0.005 * S, 0],
            [L.rRingOut1, 0.004 * S],
            [L.rRingIn1, 0.005 * S],
            [L.rRingIn1 - 0.004 * S, 0],
            [L.rRingIn1, -0.005 * S]
        ], 36);
        const ringOuter = markNamedPart(makeMesh('planet_ring_outer', ringOuterGeo, matRing, false));
        ringOuter.userData.allowFloat = true;

        const ringTrimGeo = new THREE.TorusGeometry((L.rRingOut0 + L.rRingIn1) * 0.5, 0.008 * S, 8, 36);
        ringTrimGeo.rotateX(Math.PI * 0.5);
        const ringTrim = makeMesh('planet_ring_division_trim', ringTrimGeo, matBrass);
        ringTrim.userData.allowFloat = true;
        ring1Offset.add(ringInner, ringOuter, ringTrim);

        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2 + 0.35;
            const rAst = (L.rRingOut0 + L.rRingIn1) * 0.5 + (i % 2 === 0 ? 0.025 : -0.018) * S;
            const astGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry((0.020 + (i % 3) * 0.005) * S, 0)));
            const ast = makeMesh(`planet_shepherd_rock_${i}`, astGeo, matLand);
            ast.position.set(Math.cos(ang) * rAst, ((i % 2 === 0 ? 1 : -1) * 0.016) * S, Math.sin(ang) * rAst);
            ast.rotation.set(rand() * 1.4, rand() * 1.4, rand() * 1.4);
            ast.userData.allowFloat = true;
            ring1Offset.add(ast);
        }
    }

    if (L.moonCount > 0) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.planetY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.22, 0, 0.28] });

        const orbitDist0 = L.hasRingSystem ? L.rRingOut1 + 0.14 * S : L.rPlanet * 1.72;
        const moon0Group = makeOffsetGroup(ring2Offset, 'moon_primary_offset', { pos: [orbitDist0 * 0.82, 0.06 * S, orbitDist0 * 0.56] });
        const moon0 = markNamedPart(makeMesh('planet_moon_primary', makeSmoothBlob(L.rMoon0, { wSeg: 14, hSeg: 10, amp: 0.006 * S, freq: 2.6, seed: 211 }), matLand));
        moon0.userData.allowFloat = true;
        const moon0HaloGeo = new THREE.TorusGeometry(L.rMoon0 * 1.28, 0.006 * S, 6, 20);
        moon0HaloGeo.rotateX(Math.PI * 0.35);
        const moon0Halo = makeMesh('planet_moon_primary_halo', moon0HaloGeo, matGlow, false);
        moon0Halo.userData.allowFloat = true;
        moon0Group.add(moon0, moon0Halo);

        const craterGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
        const crater0 = makeMesh('planet_moon_crater_0', craterGeo, matCloud);
        crater0.position.set(0, L.rMoon0 * 0.55, L.rMoon0 * 0.72);
        crater0.rotation.x = -0.62;
        crater0.userData.allowFloat = true;
        moon0Group.add(crater0);
        craterGeo.dispose();

        if (L.moonCount >= 2) {
            const orbitDist1 = L.hasRingSystem ? L.rRingOut1 + 0.06 * S : L.rPlanet * 1.48;
            const moon1Group = makeOffsetGroup(ring2Offset, 'moon_secondary_offset', { pos: [-orbitDist1 * 0.88, -0.09 * S, -orbitDist1 * 0.44] });
            const moon1 = markNamedPart(makeMesh('planet_moon_secondary', makeSmoothBlob(L.rMoon1, { wSeg: 12, hSeg: 10, amp: 0.005 * S, freq: 3.0, seed: 227 }), matCloud));
            moon1.userData.allowFloat = true;
            const moon1BandGeo = new THREE.TorusGeometry(L.rMoon1 * 1.08, 0.007 * S, 6, 18);
            moon1BandGeo.rotateX(Math.PI * 0.5);
            const moon1Band = makeMesh('planet_moon_secondary_band', moon1BandGeo, matBrass);
            moon1Band.userData.allowFloat = true;
            moon1Group.add(moon1, moon1Band);
        }
    }

    addSocket('label_anchor', animGroup, [0, L.planetY + L.rMeridian + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_planet_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(planetGlobe, { name: 'col_planet_globe', type: 'sphere', parentNode: corePivot, layer: 'prop' });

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
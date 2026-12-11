// Asset: magnetic_levitation_globe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'magnetic_levitation_globe',
    name: 'Magnetic Levitation Globe',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'magnetic_levitation', 'rotary_globe'],
    sceneTags: ['science', 'edu', 'globe', 'magnetic', 'levitation', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_atlas', options: ['obsidian_atlas', 'walnut_brass', 'lab_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        globeRadius: { type: 'number', group: 'proportion', default: 0.25, min: 0.20, max: 0.30, step: 0.02 },
        frameStyle: { type: 'select', group: 'structure', default: 'c_arch', options: ['c_arch', 'open_plinth'] },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian C-Arch Atlas',
            values: { colorway: 'obsidian_atlas', accentColor: '', globeRadius: 0.25, frameStyle: 'c_arch', hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lab Plinth',
            values: { colorway: 'lab_ceramic', accentColor: '', globeRadius: 0.20, frameStyle: 'open_plinth', hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Walnut Observatory',
            values: { colorway: 'walnut_brass', accentColor: '', globeRadius: 0.30, frameStyle: 'c_arch', hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Flux Telemetry',
            values: { colorway: 'obsidian_atlas', accentColor: '#00E5FF', globeRadius: 0.26, frameStyle: 'c_arch', hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Plinth Orbital',
            values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', globeRadius: 0.24, frameStyle: 'open_plinth', hasOrbitRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['solar_system_orrery', 'molecular_helix_stand', 'desk_tesla_coil', 'holographic_weather_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_atlas', 'walnut_brass', 'lab_ceramic'], 'obsidian_atlas');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const globeRadiusVal = clamp(options.globeRadius, 0.20, 0.30, 0.25);
    const frameStyle = pick(options.frameStyle, ['c_arch', 'open_plinth'], 'c_arch');
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, globeRadius: globeRadiusVal, frameStyle, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        obsidian_atlas: {
            plinth: '#232832',
            arch: '#323A48',
            metal: '#B8C4D0',
            copper: '#C87D4B',
            ocean: '#1E4E8C',
            land: '#56A846',
            glow: '#00E5FF',
            glass: '#8FD3F4'
        },
        walnut_brass: {
            plinth: '#6E4726',
            arch: '#8C5B32',
            metal: '#D4A24C',
            copper: '#B86B35',
            ocean: '#255D7A',
            land: '#C9A86A',
            glow: '#FF9E2C',
            glass: '#D9EEFA'
        },
        lab_ceramic: {
            plinth: '#3A414A',
            arch: '#E4EAF0',
            metal: '#9BA8B6',
            copper: '#D48854',
            ocean: '#2F6FD6',
            land: '#6DC478',
            glow: '#00E5FF',
            glass: '#B8E4FA'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_atlas;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const rGlobe = globeRadiusVal * S;
    const plinthH = 0.165 * S;
    const footH = 0.022 * S;
    const rPlinth = Math.max(0.32 * S, rGlobe * 1.32);
    const levGapBot = 0.14 * S;
    const levGapTop = 0.13 * S;
    const globeY = footH + plinthH + levGapBot + rGlobe;
    const upperHeadY = globeY + rGlobe + levGapTop;
    const archBackZ = -(rGlobe + 0.17 * S);
    const rOrbit = rGlobe * 1.36;

    const L = strictLayout({
        S, rGlobe, plinthH, footH, rPlinth, levGapBot, levGapTop,
        globeY, upperHeadY, archBackZ, rOrbit,
        rWell: rPlinth * 0.56,
        archSpineW: 0.095 * S,
        archSpineD: 0.052 * S,
        upperHeadH: 0.088 * S,
        rUpperHead: 0.095 * S,
        smoothness: roleProfile.smoothness
    });

    const matPlinth = makeMat('mat_mag_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04,
        microKind: colorway === 'walnut_brass' ? 'wood' : 'rubber'
    });
    const matArch = makeMat('mat_mag_arch', 'primary_surface', {
        color: pal.arch, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.60,
        microKind: colorway === 'walnut_brass' ? 'wood' : 'panel_lines'
    });
    const matMetal = makeMat('mat_mag_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_mag_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'knurled_grip'
    });
    const matOcean = makeMat('mat_globe_ocean', 'primary_surface', {
        color: pal.ocean, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matLand = makeMat('mat_globe_land', 'cloth_accent', {
        color: pal.land, roughness: 0.72, metalness: 0.02
    });
    const matGlass = makeMat('mat_mag_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mag_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_atlas;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mag_plinth) matByName.mat_mag_plinth.color.set(p.plinth);
        if (matByName.mat_mag_arch) matByName.mat_mag_arch.color.set(p.arch);
        if (matByName.mat_mag_metal) matByName.mat_mag_metal.color.set(p.metal);
        if (matByName.mat_mag_copper) matByName.mat_mag_copper.color.set(p.copper);
        if (matByName.mat_globe_ocean) matByName.mat_globe_ocean.color.set(p.ocean);
        if (matByName.mat_globe_land) matByName.mat_globe_land.color.set(p.land);
        if (matByName.mat_mag_glass) matByName.mat_mag_glass.color.set(p.glass);
        if (matByName.mat_mag_glow) {
            matByName.mat_mag_glow.color.set(g);
            setDayEmissive(matByName.mat_mag_glow, g, 0.38);
            setNightEmissive(matByName.mat_mag_glow, g, 1.55);
        }
    });

    // ---- 1. Sculpted Electromagnetic Base Plinth ----
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 1.00, L.plinthH * 0.14],
        [L.rPlinth * 0.99, L.plinthH * 0.42],
        [L.rPlinth * 0.92, L.plinthH * 0.54],
        [L.rPlinth * 0.94, L.plinthH * 0.78],
        [L.rPlinth * 0.86, L.plinthH * 0.96],
        [L.rWell * 1.08, L.plinthH],
        [L.rWell * 0.96, L.plinthH - 0.022 * S],
        [0, L.plinthH - 0.022 * S]
    ];
    const plinth = markNamedPart(makeMesh('mag_plinth_base', makeLatheProfile(plinthProfile, lodSeg(32, 16)), matPlinth));
    plinth.position.set(0, L.footH, 0);
    animGroup.add(plinth);

    const waistTrim = makeMesh('mag_plinth_waist_ring', new THREE.TorusGeometry(L.rPlinth * 0.935, 0.011 * S, lodSeg(8, 6), lodSeg(32, 16)), matMetal);
    waistTrim.rotation.x = Math.PI * 0.5;
    waistTrim.position.set(0, L.footH + L.plinthH * 0.53, 0);
    animGroup.add(waistTrim);

    const footGeo = makeRoundedBox(0.085 * S, L.footH + 0.014 * S, 0.085 * S, 0.010 * S, 2, L.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const foot = makeMesh(`mag_plinth_foot_${i + 1}`, footGeo, matMetal);
        foot.position.set(Math.cos(ang) * L.rPlinth * 0.72, (L.footH + 0.014 * S) * 0.5, Math.sin(ang) * L.rPlinth * 0.72);
        foot.rotation.y = -ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const wellY = L.footH + L.plinthH - 0.022 * S;
    const wellCollar = markNamedPart(makeMesh('mag_induction_collar', new THREE.TorusGeometry(L.rWell * 1.02, 0.015 * S, lodSeg(10, 6), lodSeg(28, 16)), matMetal));
    wellCollar.rotation.x = Math.PI * 0.5;
    wellCollar.position.set(0, L.footH + L.plinthH - 0.004 * S, 0);
    animGroup.add(wellCollar);

    const botCoil = markNamedPart(makeMesh('mag_coil_ring_bot', new THREE.TorusGeometry(L.rWell * 0.68, 0.018 * S, lodSeg(10, 6), lodSeg(28, 16)), matCopper));
    botCoil.rotation.x = Math.PI * 0.5;
    botCoil.position.set(0, wellY + 0.012 * S, 0);
    animGroup.add(botCoil);

    const botCoreCap = makeMesh('mag_core_emitter_bot', makeLatheProfile([
        [0, 0], [L.rWell * 0.36, 0], [L.rWell * 0.32, 0.016 * S], [L.rWell * 0.16, 0.024 * S], [0, 0.024 * S]
    ], lodSeg(20, 12)), matMetal);
    botCoreCap.position.set(0, wellY - 0.004 * S, 0);
    animGroup.add(botCoreCap);

    const botFluxLed = makeMesh('mag_flux_led_bot', new THREE.TorusGeometry(L.rWell * 0.44, 0.008 * S, lodSeg(8, 6), lodSeg(28, 16)), matGlow, false);
    botFluxLed.rotation.x = Math.PI * 0.5;
    botFluxLed.position.set(0, wellY + 0.016 * S, 0);
    animGroup.add(botFluxLed);

    const botLens = makeMesh('mag_lens_bot', makeLatheProfile([
        [0, 0], [L.rWell * 0.92, 0], [L.rWell * 0.92, 0.008 * S], [0, 0.014 * S]
    ], lodSeg(24, 12)), matGlass, false);
    botLens.position.set(0, L.footH + L.plinthH - 0.006 * S, 0);
    animGroup.add(botLens);

    // Front telemetry plaque mounted cleanly on plinth +Z face
    const plaqueHousing = markNamedPart(makeMesh('mag_plaque_bezel', makeRoundedBox(0.24 * S, 0.082 * S, 0.042 * S, 0.010 * S, 2, L.smoothness), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.014 * S, [0, -0.008 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_mag_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EBF4FF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MAG-LEV 9.81G', 32, h * 0.36, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(32, h * 0.64, w * 0.54, 18);
        ctx2d.fillStyle = '#526278';
        ctx2d.fillRect(32 + w * 0.58, h * 0.64, w * 0.28, 18);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('mag_plaque_face', plaqueHousing, matPlaque, [0.205 * S, 0.058 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Front-shoulder rotary calibration dials
    const dialGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.016 * S], [0.023 * S, 0.024 * S], [0, 0.024 * S]
    ], lodSeg(16, 10));
    for (const sx of [-1, 1]) {
        const dial = makeMesh(`mag_control_dial_${sx > 0 ? 'l' : 'r'}`, dialGeo, matMetal);
        dial.position.set(sx * L.rPlinth * 0.68, L.footH + L.plinthH - 0.008 * S, L.rPlinth * 0.36);
        animGroup.add(dial);
    }
    dialGeo.dispose();

    // Rear power & cooling bay on -Z for back_34 polish
    const rearBay = markNamedPart(makeMesh('mag_rear_port_bay', makeRecessedPanel(0.18 * S, 0.078 * S, 0.036 * S, 0.014 * S, 0.016 * S, 0.005 * S, { face: '-z' }), matArch));
    mountOnBounds(rearBay, plinth, '-z', 0.014 * S, [0, -0.006 * S, 0], animGroup);
    const powerJack = makeMesh('mag_rear_dc_jack', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.022 * S, 10), matCopper);
    powerJack.rotation.x = Math.PI * 0.5;
    powerJack.position.set(-0.04 * S, L.footH + L.plinthH * 0.46, -(L.rPlinth + 0.008 * S));
    const rearLed = makeMesh('mag_rear_status_led', new THREE.SphereGeometry(0.009 * S, 8, 6), matGlow, false);
    rearLed.position.set(0.045 * S, L.footH + L.plinthH * 0.46, -(L.rPlinth + 0.012 * S));
    animGroup.add(powerJack, rearLed);

    // ---- 2. Structural Suspension Frame (C-Arch vs. Open Plinth Stabilizers) ----
    let topSilhouetteY = L.globeY + L.rGlobe;

    if (frameStyle === 'c_arch') {
        const archBaseZ = -(L.rPlinth * 0.74);
        const archStartY = L.footH + L.plinthH * 0.62;
        const archTopY = L.upperHeadY + L.upperHeadH + 0.065 * S;
        topSilhouetteY = archTopY + 0.04 * S;

        const archPts = [];
        const steps = 16;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            if (t <= 0.16) {
                const u = t / 0.16;
                archPts.push([0, archStartY + (L.globeY - L.rGlobe * 0.55 - archStartY) * u, archBaseZ + (L.archBackZ - archBaseZ) * u]);
            } else if (t <= 0.64) {
                const u = (t - 0.16) / 0.48;
                const ang = -Math.PI * 0.25 + u * Math.PI * 0.62;
                const spineR = L.rGlobe + 0.18 * S;
                const cy = L.globeY + 0.04 * S;
                archPts.push([0, cy + Math.sin(ang) * spineR * 1.12, -Math.cos(ang) * spineR]);
            } else {
                const u = (t - 0.64) / 0.36;
                const pStart = archPts[archPts.length - 1];
                const zVal = pStart[2] * (1 - u);
                const yArch = pStart[1] * (1 - u) + archTopY * u + Math.sin(u * Math.PI) * 0.032 * S;
                archPts.push([0, yArch, zVal]);
            }
        }
        archPts.push([0, L.upperHeadY + L.upperHeadH * 0.5, 0]);

        const archRadii = archPts.map((_, idx) => {
            const u = idx / (archPts.length - 1);
            return (0.044 - 0.012 * u) * S;
        });
        const archGeo = makeTaperedTube(archPts, archRadii, lodSeg(28, 16), lodSeg(12, 8), {
            profile: 'rect', aspect: 0.62, widthHint: [1, 0, 0]
        });
        const archMesh = markNamedPart(makeMesh('mag_c_arch_spine', bakeConvexEdgeHighlight(archGeo), matArch));
        animGroup.add(archMesh);

        // Anchor collar where C-arch joins plinth
        const archSocket = makeMesh('mag_arch_base_collar', makeRoundedBox(0.14 * S, 0.075 * S, 0.13 * S, 0.016 * S, 2, L.smoothness), matMetal);
        archSocket.position.set(0, L.footH + L.plinthH * 0.92, archBaseZ - 0.012 * S);
        animGroup.add(archSocket);

        // Twin metallic side trim rails along C-arch
        for (const sx of [-1, 1]) {
            const railPts = archPts.slice(1, archPts.length - 2).map(p => [sx * 0.038 * S, p[1], p[2]]);
            const railGeo = makeTaperedTube(railPts, 0.009 * S, lodSeg(22, 12), 8, { profile: 'round' });
            animGroup.add(makeMesh(`mag_arch_trim_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal));
        }

        // Rear cooling heatsink fins along back spine of C-arch
        const finGeo = makeRoundedBox(0.088 * S, 0.016 * S, 0.038 * S, 0.004 * S, 2, L.smoothness);
        for (let i = 0; i < 4; i++) {
            const p = archPts[5 + i * 2];
            const fin = makeMesh(`mag_arch_heatsink_${i + 1}`, finGeo, matMetal);
            fin.position.set(0, p[1], p[2] - 0.026 * S);
            fin.rotation.x = 0.28 - i * 0.14;
            animGroup.add(fin);
        }
        finGeo.dispose();

        // Upper electromagnetic suspension head directly over north pole
        const headProfile = [
            [0, 0],
            [L.rUpperHead * 0.72, 0],
            [L.rUpperHead * 1.00, L.upperHeadH * 0.28],
            [L.rUpperHead * 0.94, L.upperHeadH * 0.78],
            [L.rUpperHead * 0.62, L.upperHeadH],
            [0, L.upperHeadH]
        ];
        const upperHead = markNamedPart(makeMesh('mag_upper_head', makeLatheProfile(headProfile, lodSeg(24, 14)), matArch));
        upperHead.position.set(0, L.upperHeadY, 0);
        animGroup.add(upperHead);

        const topCollar = makeMesh('mag_upper_head_collar', new THREE.TorusGeometry(L.rUpperHead * 0.92, 0.010 * S, 8, lodSeg(24, 14)), matMetal);
        topCollar.rotation.x = Math.PI * 0.5;
        topCollar.position.set(0, L.upperHeadY + L.upperHeadH * 0.22, 0);
        animGroup.add(topCollar);

        const topCoil = makeMesh('mag_coil_ring_top', new THREE.TorusGeometry(L.rUpperHead * 0.56, 0.012 * S, 8, lodSeg(20, 12)), matCopper);
        topCoil.rotation.x = Math.PI * 0.5;
        topCoil.position.set(0, L.upperHeadY - 0.003 * S, 0);
        animGroup.add(topCoil);

        const topFluxLed = makeMesh('mag_flux_led_top', new THREE.TorusGeometry(L.rUpperHead * 0.34, 0.006 * S, 8, lodSeg(20, 12)), matGlow, false);
        topFluxLed.rotation.x = Math.PI * 0.5;
        topFluxLed.position.set(0, L.upperHeadY - 0.006 * S, 0);
        animGroup.add(topFluxLed);
    } else {
        // Open-plinth 3-pod radial magnetic stabilizer emitters
        topSilhouetteY = L.globeY + L.rGlobe + (hasOrbitRing ? 0.12 * S : 0.04 * S);
        const podHousingGeo = makeRoundedBox(0.072 * S, 0.095 * S, 0.088 * S, 0.014 * S, 2, L.smoothness);
        const podTipGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.020 * S, 0.028 * S], [0, 0.032 * S]
        ], lodSeg(14, 10));
        const podLedGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 16);

        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2 / 3) - Math.PI * 0.5;
            const podGroup = makeGroup(`mag_stabilizer_pod_${i + 1}`);
            podGroup.position.set(Math.cos(ang) * L.rPlinth * 0.72, L.footH + L.plinthH + 0.018 * S, Math.sin(ang) * L.rPlinth * 0.72);
            podGroup.rotation.y = -ang + Math.PI * 0.5;
            const housing = markNamedPart(makeMesh(`mag_emitter_housing_${i + 1}`, podHousingGeo, matArch));
            housing.rotation.x = 0.42;
            const tip = makeMesh(`mag_emitter_coil_${i + 1}`, podTipGeo, matCopper);
            tip.position.set(0, 0.042 * S, 0.022 * S);
            tip.rotation.x = 0.42;
            const led = makeMesh(`mag_emitter_led_${i + 1}`, podLedGeo, matGlow, false);
            led.position.set(0, 0.056 * S, 0.029 * S);
            led.rotation.x = Math.PI * 0.5 + 0.42;
            podGroup.add(housing, tip, led);
            animGroup.add(podGroup);
        }
        podHousingGeo.dispose();
        podTipGeo.dispose();
        podLedGeo.dispose();
    }

    // ---- 3. Levitating Globe Core (Zeroed core_pivot + 23.4 deg Axial Tilt Offset) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.65 }
    }));
    const globeTiltOffset = makeOffsetGroup(corePivot, 'globe_tilt_offset', { rot: [0, 0, 23.4 * Math.PI / 180] });

    const globeSphere = markNamedPart(makeMesh('mag_globe_ocean', new THREE.SphereGeometry(L.rGlobe, lodSeg(30, 18), lodSeg(22, 14)), matOcean));
    globeSphere.userData.allowFloat = true;
    globeTiltOffset.add(globeSphere);

    // Sculpted 3D relief continents hugging the globe surface
    const continentDefs = [
        { name: 'americas_n', latDeg: 36, lonDeg: -98, rx: 0.36, ry: 0.24, seed: 11 },
        { name: 'americas_s', latDeg: -16, lonDeg: -60, rx: 0.22, ry: 0.30, seed: 23 },
        { name: 'eurasia_w', latDeg: 46, lonDeg: 32, rx: 0.42, ry: 0.26, seed: 37 },
        { name: 'eurasia_e', latDeg: 34, lonDeg: 102, rx: 0.38, ry: 0.24, seed: 43 },
        { name: 'africa', latDeg: 6, lonDeg: 22, rx: 0.28, ry: 0.32, seed: 59 },
        { name: 'australia', latDeg: -25, lonDeg: 134, rx: 0.22, ry: 0.16, seed: 71 },
        { name: 'greenland', latDeg: 70, lonDeg: -42, rx: 0.18, ry: 0.14, seed: 83 }
    ];
    for (const c of continentDefs) {
        const lat = c.latDeg * Math.PI / 180;
        const lon = c.lonDeg * Math.PI / 180;
        const dir = new THREE.Vector3(
            Math.cos(lat) * Math.sin(lon),
            Math.sin(lat),
            Math.cos(lat) * Math.cos(lon)
        ).normalize();
        const patchGeo = makeSmoothBlob(L.rGlobe * 0.42, {
            wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6),
            amp: 0.14, freq: 2.2,
            scaleX: c.rx * 2.1, scaleY: c.ry * 2.1, scaleZ: 0.28,
            seed: c.seed
        });
        const patch = makeMesh(`mag_continent_${c.name}`, patchGeo, matLand);
        patch.position.copy(dir).multiplyScalar(L.rGlobe * 0.965);
        patch.lookAt(dir.clone().multiplyScalar(L.rGlobe * 2.0));
        patch.userData.allowFloat = true;
        globeTiltOffset.add(patch);
    }

    // Equatorial & Prime Meridian brass reference bands
    const eqRing = makeMesh('mag_globe_equator_band', new THREE.TorusGeometry(L.rGlobe * 1.006, 0.0055 * S, 8, lodSeg(36, 20)), matMetal);
    eqRing.rotation.x = Math.PI * 0.5;
    eqRing.userData.allowFloat = true;
    const meridianRing = makeMesh('mag_globe_meridian_band', new THREE.TorusGeometry(L.rGlobe * 1.004, 0.0045 * S, 8, lodSeg(36, 20)), matMetal);
    meridianRing.userData.allowFloat = true;
    globeTiltOffset.add(eqRing, meridianRing);

    // North & South magnetic induction pole caps
    const poleCapGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.030 * S, 0.012 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(16, 10));
    const polePipGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sy of [-1, 1]) {
        const cap = makeMesh(`mag_globe_pole_${sy > 0 ? 'n' : 's'}`, poleCapGeo, matMetal);
        cap.position.set(0, sy * (L.rGlobe - 0.004 * S), 0);
        if (sy < 0) cap.rotation.x = Math.PI;
        cap.userData.allowFloat = true;
        const pip = makeMesh(`mag_globe_pole_led_${sy > 0 ? 'n' : 's'}`, polePipGeo, matGlow, false);
        pip.position.set(0, sy * (L.rGlobe + 0.014 * S), 0);
        pip.userData.allowFloat = true;
        globeTiltOffset.add(cap, pip);
    }
    poleCapGeo.dispose();
    polePipGeo.dispose();

    // Outer optical atmospheric gloss shell
    const atmoShell = makeMesh('mag_globe_atmo_shell', new THREE.SphereGeometry(L.rGlobe * 1.036, lodSeg(22, 14), lodSeg(16, 10)), matGlass, false);
    atmoShell.userData.allowFloat = true;
    globeTiltOffset.add(atmoShell);

    // ---- 4. Levitating Orbital Telemetry Ring & Mini Satellite ----
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.globeY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
        }));
        const orbitOffset = makeOffsetGroup(ringPivot, 'orbit_ring_offset', { rot: [0.34, 0, -0.22] });

        const orbitTrack = markNamedPart(makeMesh('mag_orbit_ring_track', new THREE.TorusGeometry(L.rOrbit, 0.012 * S, 8, lodSeg(36, 20)), matMetal));
        orbitTrack.rotation.x = Math.PI * 0.5;
        orbitTrack.userData.allowFloat = true;
        orbitOffset.add(orbitTrack);

        const orbitGlow = makeMesh('mag_orbit_flux_filament', new THREE.TorusGeometry(L.rOrbit - 0.013 * S, 0.0045 * S, 6, lodSeg(36, 20)), matGlow, false);
        orbitGlow.rotation.x = Math.PI * 0.5;
        orbitGlow.userData.allowFloat = true;
        orbitOffset.add(orbitGlow);

        // Mini orbiting satellite
        const satGroup = makeGroup('mag_orbit_satellite');
        satGroup.position.set(L.rOrbit, 0, 0);
        const satBody = markNamedPart(makeMesh('mag_satellite_body', makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.006 * S, 2, L.smoothness), matMetal));
        satBody.userData.allowFloat = true;
        const satBeacon = makeMesh('mag_satellite_beacon', new THREE.SphereGeometry(0.009 * S, 8, 6), matGlow, false);
        satBeacon.position.set(0, 0.018 * S, 0);
        satBeacon.userData.allowFloat = true;
        satGroup.add(satBody, satBeacon);

        const wingGeo = makeRoundedBox(0.012 * S, 0.005 * S, 0.056 * S, 0.002 * S, 2, L.smoothness);
        for (const sz of [-1, 1]) {
            const wing = makeMesh(`mag_satellite_wing_${sz > 0 ? 'f' : 'b'}`, wingGeo, matOcean);
            wing.position.set(0, 0, sz * 0.044 * S);
            wing.userData.allowFloat = true;
            satGroup.add(wing);
        }
        wingGeo.dispose();
        orbitOffset.add(satGroup);

        // Two counter-balance telemetry nodes along orbit
        const nodeGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
        for (let i = 1; i <= 2; i++) {
            const a = i * (Math.PI * 2 / 3);
            const node = makeMesh(`mag_orbit_node_${i}`, nodeGeo, matCopper);
            node.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            node.userData.allowFloat = true;
            orbitOffset.add(node);
        }
        nodeGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, topSilhouetteY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_mag_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(corePivot, { name: 'col_mag_globe', type: 'sphere', parentNode: corePivot, layer: 'prop' });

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
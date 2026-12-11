// Asset: abstract_sphere_sculpture | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (abstract_hero_sculpture) | Rig: handheld_showcase
// Layered kinetic split-sphere sculpture with orbital gimbals, faceted core, and optional gallery plinth

export const meta = {
    id: 'abstract_sphere_sculpture',
    name: 'Abstract Sphere Sculpture',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.70, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_sculpture', 'gallery_piece'],
    sceneTags: ['abstract', 'sphere', 'sculpture', 'orbital', 'modern', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_chrome', options: ['cobalt_chrome', 'obsidian_gold', 'alabaster_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sphereRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        orbitCount: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Chrome Gallery',
            values: { colorway: 'cobalt_chrome', accentColor: '', sphereRadius: 0.36, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Jade Cradle',
            values: { colorway: 'alabaster_jade', accentColor: '', sphereRadius: 0.28, orbitCount: 1, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Armillary',
            values: { colorway: 'obsidian_gold', accentColor: '', sphereRadius: 0.44, orbitCount: 3, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Luminous Core',
            values: { colorway: 'cobalt_chrome', accentColor: '#00E5FF', sphereRadius: 0.36, orbitCount: 3, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floating Gold Cradle',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', sphereRadius: 0.40, orbitCount: 2, hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abstract_torus_knot', 'abstract_crystal_monolith', 'abstract_kinetic_pendulum', 'abstract_wave_ribbon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_chrome', 'obsidian_gold', 'alabaster_jade'], 'cobalt_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sphereRadius = clamp(options.sphereRadius, 0.28, 0.44, 0.36);
    const orbitCount = clampInt(options.orbitCount, 1, 3, 2);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, sphereRadius, orbitCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        cobalt_chrome: { primary: '#DCE4EC', metal: '#2F6FD6', hardware: '#B8C4D0', plinth: '#252A34', glass: '#8FD3F4', glow: '#00E5FF' },
        obsidian_gold: { primary: '#2E333B', metal: '#D4A24C', hardware: '#9E7B42', plinth: '#221E1C', glass: '#F4D5A8', glow: '#FF9E2C' },
        alabaster_jade: { primary: '#F2EFE9', metal: '#3B8C5A', hardware: '#C9B07A', plinth: '#2A3336', glass: '#A8E6CF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const rSphere = sphereRadius * S;
    const plinthH = hasPedestal ? 0.18 * S : 0.055 * S;
    const stemH = hasPedestal ? 0.17 * S : 0.06 * S;
    const rOuter = rSphere + 0.075 * S;
    const centerY = plinthH + stemH + rOuter + 0.04 * S;

    const L = strictLayout({
        S,
        rSphere,
        rCore: rSphere * 0.38,
        rGlass: rSphere * 0.64,
        rOuter,
        rOrbit1: rOuter + 0.085 * S,
        rOrbit2: rOuter + 0.145 * S,
        rOrbit3: rOuter + 0.205 * S,
        plinthW: 0.74 * S,
        plinthH,
        plinthD: 0.60 * S,
        stemH,
        centerY,
        orbitCount,
        hasPedestal: hasPedestal ? 1 : 0
    });

    const matPrimary = makeMat('mat_sculpture_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_sculpture_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHardware = makeMat('mat_sculpture_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_sculpture_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.85, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sculpture_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sculpture_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sculpture_primary) matByName.mat_sculpture_primary.color.set(p.primary);
        if (matByName.mat_sculpture_metal) matByName.mat_sculpture_metal.color.set(p.metal);
        if (matByName.mat_sculpture_hardware) matByName.mat_sculpture_hardware.color.set(p.hardware);
        if (matByName.mat_sculpture_plinth) matByName.mat_sculpture_plinth.color.set(p.plinth);
        if (matByName.mat_sculpture_glass) matByName.mat_sculpture_glass.color.set(p.glass);
        if (matByName.mat_sculpture_glow) {
            matByName.mat_sculpture_glow.color.set(g);
            setDayEmissive(matByName.mat_sculpture_glow, g, 0.35);
            setNightEmissive(matByName.mat_sculpture_glow, g, 1.55);
        }
    });

    const ringSeg = lodSeg(36, 20);
    const latheSeg = lodSeg(28, 16);

    // 1. Base & Support Assembly (Gallery Plinth vs Minimal Floor Cradle)
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'sculpture_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
        animGroup.add(plinth);

        const plinthTopCap = makeMesh(
            'sculpture_plinth_cap',
            makeRoundedBox(L.plinthW * 0.86, 0.028 * S, L.plinthD * 0.84, 0.012 * S, 2, roleProfile.smoothness),
            matPrimary
        );
        plinthTopCap.position.set(0, L.plinthH + 0.022 * S, 0);
        animGroup.add(plinthTopCap);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`sculpture_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
                foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const rearVent = makeMesh(
            'sculpture_plinth_rear_vent',
            makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.50, 0.036 * S, 0.024 * S, 0.020 * S, 0.006 * S),
            matHardware
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.5 + 0.016 * S, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(rearVent);

        const plaqueHousing = markNamedPart(makeMesh(
            'sculpture_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.095 * S, 0.040 * S, 0.010 * S, 2, 2.6),
            matHardware
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_sculpture_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121721';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.beginPath();
            ctx2d.arc(76, h * 0.5, 36, 0, Math.PI * 2);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.arc(76, h * 0.5, 14, 0, Math.PI * 2);
            ctx2d.fillStyle = glowHex;
            ctx2d.fill();
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('ORBITAL SPHERE 01', 136, h * 0.48, w - 160);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('KINETIC EDITION', 136, h * 0.76, w - 160);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('sculpture_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stemPts = [
            [0, 0], [0.13 * S, 0], [0.13 * S, 0.025 * S], [0.085 * S, 0.055 * S],
            [0.068 * S, L.stemH * 0.55], [0.095 * S, L.stemH - 0.02 * S],
            [0.105 * S, L.stemH + 0.02 * S], [0, L.stemH + 0.02 * S]
        ];
        const stem = markNamedPart(makeMesh('sculpture_stem', makeLatheProfile(stemPts, latheSeg), matMetal));
        stem.position.set(0, L.plinthH + 0.024 * S, 0);
        animGroup.add(stem);

        const stemCollar = makeMesh(
            'sculpture_stem_collar',
            makeRoundedBox(0.24 * S, 0.032 * S, 0.24 * S, 0.012 * S, 2, roleProfile.smoothness),
            matHardware
        );
        stemCollar.position.set(0, L.plinthH + 0.038 * S, 0);
        animGroup.add(stemCollar);
    } else {
        const baseRingPts = [
            [0, 0], [0.24 * S, 0], [0.26 * S, 0.024 * S], [0.23 * S, 0.052 * S],
            [0.11 * S, 0.072 * S], [0.09 * S, L.plinthH + L.stemH + 0.01 * S],
            [0, L.plinthH + L.stemH + 0.01 * S]
        ];
        const cradleBase = markNamedPart(makeMesh('sculpture_cradle_base', makeLatheProfile(baseRingPts, latheSeg), matPlinth));
        cradleBase.position.set(0, 0.012 * S, 0);
        animGroup.add(cradleBase);

        const padGeo = makeRoundedBox(0.085 * S, 0.024 * S, 0.085 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
            const pad = makeMesh(`sculpture_cradle_foot_${i + 1}`, padGeo, matHardware);
            pad.position.set(Math.cos(ang) * 0.21 * S, 0.012 * S, Math.sin(ang) * 0.21 * S);
            pad.rotation.y = -ang;
            animGroup.add(pad);
        }
        padGeo.dispose();
    }

    // U-Cradle Arch & Trunnion Pins anchoring outer meridian
    const rCradle = L.rOuter + 0.042 * S;
    const cradlePts = [];
    for (let i = 0; i <= 16; i++) {
        const a = -Math.PI * 0.92 + (i / 16) * (Math.PI * 0.84);
        cradlePts.push([Math.cos(a) * rCradle, L.centerY + Math.sin(a) * rCradle, 0]);
    }
    const cradleArc = markNamedPart(makeMesh(
        'sculpture_cradle_arc',
        makeTaperedTube(cradlePts, 0.022 * S, 24, 10, { profile: 'strap', aspect: 0.55, widthHint: [0, 0, 1] }),
        matHardware
    ));
    animGroup.add(cradleArc);

    const cradleNeck = makeStrutBetween(
        'sculpture_cradle_neck',
        [0, L.plinthH + L.stemH - 0.01 * S, 0],
        [0, L.centerY - rCradle + 0.01 * S, 0],
        [0.042 * S, 0.032 * S],
        matHardware,
        { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(cradleNeck);

    for (const sx of [-1, 1]) {
        const pinY = L.centerY - Math.sin(Math.PI * 0.08) * rCradle;
        const pinXOuter = sx * Math.cos(Math.PI * 0.08) * rCradle;
        const pinXInner = sx * Math.cos(Math.PI * 0.08) * L.rOuter;
        makeStrutBetween(
            `sculpture_cradle_pin_${sx > 0 ? 'l' : 'r'}`,
            [pinXOuter, pinY, 0],
            [pinXInner, pinY, 0],
            0.018 * S,
            matMetal,
            { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 2. Outer Meridian Frame + Cardinal Bolts
    const meridianPts = [];
    for (let i = 0; i < ringSeg; i++) {
        const a = (i / ringSeg) * Math.PI * 2;
        meridianPts.push([Math.cos(a) * L.rOuter, L.centerY + Math.sin(a) * L.rOuter, 0]);
    }
    const outerMeridian = markNamedPart(makeMesh(
        'sculpture_outer_meridian',
        makeTaperedTube(meridianPts, 0.024 * S, ringSeg, 10, { closed: true, profile: 'rect', aspect: 0.65, widthHint: [0, 0, 1] }),
        matPrimary
    ));
    animGroup.add(outerMeridian);

    const rivetGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const rivet = makeMesh(`sculpture_meridian_rivet_${i + 1}`, rivetGeo, matHardware);
        rivet.position.set(Math.cos(a) * (L.rOuter + 0.012 * S), L.centerY + Math.sin(a) * (L.rOuter + 0.012 * S), 0);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // 3. Hero Kinetic Core & Layered Split-Sphere Sculpture
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
    }));

    const coreGem = markNamedPart(makeMesh(
        'sculpture_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    ));
    corePivot.add(coreGem);

    const coreCagePts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        coreCagePts.push([Math.cos(a) * (L.rCore * 1.18), 0, Math.sin(a) * (L.rCore * 1.18)]);
    }
    const coreCage = makeMesh(
        'sculpture_core_cage',
        makeTaperedTube(coreCagePts, 0.014 * S, 24, 8, { closed: true, profile: 'rect', aspect: 0.7 }),
        matHardware
    );
    corePivot.add(coreCage);

    const glassShell = markNamedPart(makeMesh(
        'sculpture_core_glass_shell',
        new THREE.SphereGeometry(L.rGlass, lodSeg(24, 14), lodSeg(18, 10)),
        matGlass,
        false
    ));
    corePivot.add(glassShell);

    // Sculpted North & South Polar Dome Caps (watertight lathe profiles)
    const buildPolarCapPts = (signY) => {
        const pts = [[0, signY * L.rSphere * 0.64]];
        for (let i = 0; i <= 8; i++) {
            const phi = 0.42 + (i / 8) * (Math.PI * 0.5 - 0.42);
            const rad = Math.cos(phi) * L.rSphere;
            const y = signY * Math.sin(phi) * L.rSphere;
            pts.push([rad, y]);
        }
        pts.push([0, signY * L.rSphere]);
        return signY > 0 ? pts : pts.reverse();
    };
    const northCap = markNamedPart(makeMesh('sculpture_cap_north', makeLatheProfile(buildPolarCapPts(1), latheSeg), matPrimary));
    const southCap = markNamedPart(makeMesh('sculpture_cap_south', makeLatheProfile(buildPolarCapPts(-1), latheSeg), matPrimary));
    corePivot.add(northCap, southCap);

    // 3 Interlocking Sinusoidal Sculptural Wave Bands around the Sphere
    const waveConfigs = [
        { name: 'sculpture_wave_band_1', mat: matMetal, amp: 0.28, phase: 0, tiltX: 0.24, tiltZ: -0.18 },
        { name: 'sculpture_wave_band_2', mat: matPrimary, amp: 0.24, phase: (Math.PI * 2) / 3, tiltX: -0.32, tiltZ: 0.22 },
        { name: 'sculpture_wave_band_3', mat: matHardware, amp: 0.20, phase: (Math.PI * 4) / 3, tiltX: 0.14, tiltZ: 0.42 }
    ];
    for (const cfg of waveConfigs) {
        const bandPts = [];
        for (let i = 0; i < ringSeg; i++) {
            const a = (i / ringSeg) * Math.PI * 2;
            const lat = Math.sin(a * 2 + cfg.phase) * cfg.amp;
            const rBand = L.rSphere * 0.94;
            bandPts.push([
                Math.cos(a) * Math.cos(lat) * rBand,
                Math.sin(lat) * rBand,
                Math.sin(a) * Math.cos(lat) * rBand
            ]);
        }
        const bandMesh = markNamedPart(makeMesh(
            cfg.name,
            makeTaperedTube(bandPts, 0.022 * S, ringSeg, 8, { closed: true, profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }),
            cfg.mat
        ));
        bandMesh.rotation.set(cfg.tiltX, 0, cfg.tiltZ);
        corePivot.add(bandMesh);
    }

    // Internal Radial Struts & Meridional Sculptural Fins (ensures 100% solid connectivity + 4-view richness)
    const strutAnchors = [
        [0, L.rSphere * 0.72, 0],
        [0, -L.rSphere * 0.72, 0],
        [L.rSphere * 0.88, 0, 0],
        [-L.rSphere * 0.88, 0, 0],
        [0, 0, L.rSphere * 0.88],
        [0, 0, -L.rSphere * 0.88]
    ];
    for (let i = 0; i < strutAnchors.length; i++) {
        makeStrutBetween(
            `sculpture_radial_strut_${i + 1}`,
            [0, 0, 0],
            strutAnchors[i],
            0.014 * S,
            matHardware,
            { embed: 0.016 * S, radialSeg: 8, parent: corePivot }
        );
    }

    const finGeo = makeRoundedBox(0.032 * S, L.rSphere * 0.62, 0.068 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        const fin = makeMesh(`sculpture_shell_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(Math.cos(a) * L.rSphere * 0.82, 0, Math.sin(a) * L.rSphere * 0.82);
        fin.rotation.y = -a + Math.PI / 2;
        corePivot.add(fin);
    }
    finGeo.dispose();

    // 4. Kinetic Orbiting Rings (1 to 3 rings via orbitCount structure knob)
    const orbitSpecs = [
        { idx: 1, radius: L.rOrbit1, tubeR: 0.018 * S, spinRpm: 14, rot: [0.46, 0, 0.28], mat: matMetal, nodeMat: matGlow },
        { idx: 2, radius: L.rOrbit2, tubeR: 0.015 * S, spinRpm: -10, rot: [-0.52, 0.35, -0.34], mat: matHardware, nodeMat: matPrimary },
        { idx: 3, radius: L.rOrbit3, tubeR: 0.012 * S, spinRpm: 18, rot: [1.05, -0.25, 0.42], mat: matPrimary, nodeMat: matGlow }
    ];

    const satNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const satClipGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.044 * S, 0.008 * S, 2, roleProfile.smoothness);

    for (let i = 0; i < L.orbitCount; i++) {
        const spec = orbitSpecs[i];
        const ringPivot = markNamedPart(mountPivotAtLocal(`ring_${spec.idx}_pivot`, animGroup, [0, L.centerY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: spec.spinRpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, `ring_${spec.idx}_offset`, { rot: spec.rot });

        const oPts = [];
        for (let k = 0; k < ringSeg; k++) {
            const a = (k / ringSeg) * Math.PI * 2;
            oPts.push([Math.cos(a) * spec.radius, 0, Math.sin(a) * spec.radius]);
        }
        const orbitMesh = makeMesh(
            `sculpture_orbit_ring_${spec.idx}`,
            makeTaperedTube(oPts, spec.tubeR, ringSeg, 8, { closed: true, profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0] }),
            spec.mat
        );
        orbitMesh.userData.allowFloat = true;
        ringOffset.add(orbitMesh);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'a' : 'b';
            const satNode = makeMesh(`sculpture_orbit_node_${spec.idx}${tag}`, satNodeGeo, spec.nodeMat, spec.nodeMat !== matGlow);
            satNode.position.set(sgn * spec.radius, 0, 0);
            satNode.userData.allowFloat = true;
            ringOffset.add(satNode);

            const satClip = makeMesh(`sculpture_orbit_clip_${spec.idx}${tag}`, satClipGeo, matHardware);
            satClip.position.set(0, 0, sgn * spec.radius);
            satClip.userData.allowFloat = true;
            ringOffset.add(satClip);
        }
    }
    satNodeGeo.dispose();
    satClipGeo.dispose();

    // 5. Standard Showcase Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.centerY + L.rOuter + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_sculpture_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(corePivot, { name: 'col_sculpture_core', type: 'sphere', parentNode: corePivot, layer: 'prop' });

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
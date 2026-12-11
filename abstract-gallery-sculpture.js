// Asset: abstract_gallery_sculpture | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Sculptural twin-ribbon gallery monolith with magnetic levitation core, kinetic orbit rings & museum plinth.
// Rig: handheld_showcase (core_pivot + ring_1..3_pivot) | Socket: label_anchor | Align: auto-bottom

export const meta = {
    id: 'abstract_gallery_sculpture',
    name: 'Abstract Gallery Sculpture',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'gallery_sculpture'],
    sceneTags: ['abstract', 'sculpture', 'gallery', 'museum', 'hero', 'kinetic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gallery_alabaster', options: ['gallery_alabaster', 'obsidian_brass', 'cobalt_terrazzo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.32, step: 0.04 },
        orbitCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gallery Alabaster Monolith',
            values: { colorway: 'gallery_alabaster', accentColor: '', extrudeDepth: 0.24, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tabletop Cobalt Arc',
            values: { colorway: 'cobalt_terrazzo', accentColor: '', extrudeDepth: 0.16, orbitCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Gyro',
            values: { colorway: 'obsidian_brass', accentColor: '', extrudeDepth: 0.32, orbitCount: 3, hasPedestal: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Nocturne Gallery Spotlight',
            values: { colorway: 'obsidian_brass', accentColor: '#FF9E2C', extrudeDepth: 0.24, orbitCount: 2, hasPedestal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Minimalist Single-Orbit',
            values: { colorway: 'cobalt_terrazzo', accentColor: '#00E5FF', extrudeDepth: 0.28, orbitCount: 1, hasPedestal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['kinetic_mobius_monolith', 'faceted_prism_totem', 'levitating_gyro_orb', 'museum_velvet_stanchion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gallery_alabaster', 'obsidian_brass', 'cobalt_terrazzo'], 'gallery_alabaster');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.32, 0.24);
    const orbitCount = clampInt(options.orbitCount, 0, 3, 2);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, orbitCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        gallery_alabaster: {
            primary: '#EFEAE2',
            secondary: '#525964',
            metal: '#D4A24C',
            plinth: '#2E333B',
            velvet: '#3A2834',
            glass: '#D6ECFA',
            glow: '#FF9E2C'
        },
        obsidian_brass: {
            primary: '#2A2F38',
            secondary: '#6B7280',
            metal: '#DDA84F',
            plinth: '#1F232A',
            velvet: '#4B222D',
            glass: '#BFE4F8',
            glow: '#FF9E2C'
        },
        cobalt_terrazzo: {
            primary: '#2F6FD6',
            secondary: '#D9D2C5',
            metal: '#C8D2DC',
            plinth: '#252B36',
            velvet: '#1E3148',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gallery_alabaster;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const depthScale = extrudeDepth / 0.24;
    const plinthBaseH = hasPedestal ? 0.08 * S : 0;
    const plinthUpperH = hasPedestal ? 0.28 * S : 0;
    const velvetH = hasPedestal ? 0.024 * S : 0;
    const cradleBaseY = plinthBaseH + plinthUpperH + velvetH;
    const cradleH = 0.13 * S;
    const archSpanH = 0.84 * S;
    const coreY = cradleBaseY + cradleH + archSpanH * 0.46;

    const L = strictLayout({
        S,
        depthScale,
        hasPedestal,
        orbitCount,
        plinthBaseW: 0.72 * S,
        plinthBaseH,
        plinthBaseD: 0.62 * S,
        plinthUpperW: 0.62 * S,
        plinthUpperH,
        plinthUpperD: 0.52 * S,
        velvetW: 0.52 * S,
        velvetH,
        velvetD: 0.44 * S,
        cradleBaseY,
        cradleH,
        rCradle: 0.23 * S,
        archSpanH,
        ribbonThick: 0.056 * S * depthScale,
        coreY,
        rCore: 0.115 * S,
        sculptureTopY: cradleBaseY + cradleH + archSpanH + 0.06 * S
    });

    const matPrimary = makeMat('mat_sculpt_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.34,
        metalness: 0.06,
        hdrClearcoat: 0.55,
        aoMode: 'warm'
    });
    const matSecondary = makeMat('mat_sculpt_secondary', 'stone_mineral', {
        color: pal.secondary,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'warm'
    });
    const matMetal = makeMat('mat_sculpt_brass', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_sculpt_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matVelvet = makeMat('mat_sculpt_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_sculpt_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sculpt_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gallery_alabaster;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sculpt_primary) matByName.mat_sculpt_primary.color.set(p.primary);
        if (matByName.mat_sculpt_secondary) matByName.mat_sculpt_secondary.color.set(p.secondary);
        if (matByName.mat_sculpt_brass) matByName.mat_sculpt_brass.color.set(p.metal);
        if (matByName.mat_sculpt_plinth) matByName.mat_sculpt_plinth.color.set(p.plinth);
        if (matByName.mat_sculpt_velvet) matByName.mat_sculpt_velvet.color.set(p.velvet);
        if (matByName.mat_sculpt_glass) matByName.mat_sculpt_glass.color.set(p.glass);
        if (matByName.mat_sculpt_glow) {
            matByName.mat_sculpt_glow.color.set(g);
            setDayEmissive(matByName.mat_sculpt_glow, g, 0.35);
            setNightEmissive(matByName.mat_sculpt_glow, g, 1.55);
        }
    });

    const baseColliderNodes = [];
    const archColliderNodes = [];

    if (L.hasPedestal) {
        const plinthLower = markNamedPart(makeMesh(
            'gallery_plinth_base',
            makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseD, 0.022 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthLower.position.set(0, L.plinthBaseH * 0.5 + 0.016 * S, 0);
        animGroup.add(plinthLower);
        baseColliderNodes.push(plinthLower);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`gallery_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthBaseW * 0.40), 0.012 * S, sz * (L.plinthBaseD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthUpper = markNamedPart(makeMesh(
            'gallery_plinth_column',
            makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.026 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthUpper.position.set(0, L.plinthBaseH + 0.016 * S + L.plinthUpperH * 0.5 - 0.008 * S, 0);
        animGroup.add(plinthUpper);
        baseColliderNodes.push(plinthUpper);

        const revealBand = makeMesh(
            'gallery_plinth_brass_reveal',
            makeRoundedBox(L.plinthUpperW + 0.018 * S, 0.022 * S, L.plinthUpperD + 0.018 * S, 0.008 * S, 2, 2.5),
            matMetal
        );
        revealBand.position.set(0, L.plinthBaseH + 0.014 * S, 0);
        animGroup.add(revealBand);

        const velvetPad = markNamedPart(makeMesh(
            'gallery_velvet_pad',
            makeRoundedBox(L.velvetW, L.velvetH, L.velvetD, 0.010 * S, 2, 2.4),
            matVelvet
        ));
        velvetPad.position.set(0, L.cradleBaseY - L.velvetH * 0.5 + 0.006 * S, 0);
        animGroup.add(velvetPad);

        const rearRecess = makeMesh(
            'gallery_plinth_rear_access',
            makeRecessedPanel(L.plinthUpperW * 0.56, L.plinthUpperH * 0.52, 0.028 * S, 0.024 * S, 0.016 * S, 0.006 * S),
            matSecondary
        );
        rearRecess.rotation.y = Math.PI;
        rearRecess.position.set(0, plinthUpper.position.y, -L.plinthUpperD * 0.5 + 0.004 * S);
        animGroup.add(rearRecess);

        const plaqueHousing = markNamedPart(makeMesh(
            'gallery_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.115 * S, 0.038 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinthUpper, '+z', 0.010 * S, [0, 0.01 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_gallery_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12151C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#F5F1E8';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('SOLSTICE NO. 09', w * 0.5, h * 0.44, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w * 0.28, h * 0.56, w * 0.44, 6);
            ctx2d.fillStyle = '#B8C2CE';
            ctx2d.font = '24px sans-serif';
            ctx2d.fillText('KINETIC MONOLITH · ED. I', w * 0.5, h * 0.78, w - 72);
        }, {
            width: 512,
            height: 192,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.16,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.10,
            nightUseAccent: true
        });
        mountSurfaceDecal('gallery_plaque_face', plaqueHousing, matPlaque, [0.295 * S, 0.086 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }

    const cradleProfile = [
        [0, 0],
        [L.rCradle * 1.04, 0],
        [L.rCradle * 1.06, 0.022 * S],
        [L.rCradle * 0.94, 0.048 * S],
        [L.rCradle * 0.82, 0.082 * S],
        [L.rCradle * 0.88, L.cradleH - 0.014 * S],
        [L.rCradle * 0.76, L.cradleH],
        [0, L.cradleH]
    ];
    const cradleBase = markNamedPart(makeMesh(
        'sculpture_cradle_base',
        makeLatheProfile(cradleProfile, 24),
        matSecondary
    ));
    cradleBase.position.set(0, L.cradleBaseY - 0.006 * S, 0);
    animGroup.add(cradleBase);
    baseColliderNodes.push(cradleBase);

    const cradleRim = makeMesh(
        'sculpture_cradle_brass_rim',
        new THREE.TorusGeometry(L.rCradle * 0.86, 0.016 * S, 10, 28),
        matMetal
    );
    cradleRim.rotation.x = Math.PI * 0.5;
    cradleRim.position.set(0, L.cradleBaseY + L.cradleH - 0.014 * S, 0);
    animGroup.add(cradleRim);

    const emitterDish = makeMesh(
        'sculpture_emitter_dish',
        makeLatheProfile([
            [0, 0],
            [L.rCradle * 0.58, 0],
            [L.rCradle * 0.54, 0.022 * S],
            [L.rCradle * 0.32, 0.012 * S],
            [0, 0.010 * S]
        ], 20),
        matPlinth
    );
    emitterDish.position.set(0, L.cradleBaseY + L.cradleH - 0.008 * S, 0);
    animGroup.add(emitterDish);

    const emitterGlow = makeMesh(
        'sculpture_emitter_ring',
        new THREE.TorusGeometry(L.rCradle * 0.34, 0.009 * S, 8, 24),
        matGlow,
        false
    );
    emitterGlow.rotation.x = Math.PI * 0.5;
    emitterGlow.position.set(0, L.cradleBaseY + L.cradleH + 0.008 * S, 0);
    animGroup.add(emitterGlow);

    const cradlePadGeo = makeRoundedBox(0.055 * S, 0.020 * S, 0.055 * S, 0.007 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pad = makeMesh(`sculpture_cradle_pad_${i + 1}`, cradlePadGeo, matMetal);
        pad.position.set(
            Math.cos(ang) * L.rCradle * 0.88,
            L.cradleBaseY + 0.006 * S,
            Math.sin(ang) * L.rCradle * 0.88
        );
        pad.rotation.y = -ang;
        animGroup.add(pad);
    }
    cradlePadGeo.dispose();

    const anchorY = L.cradleBaseY + L.cradleH - 0.020 * S;
    const primaryPts = [
        [-0.145 * S, anchorY, 0.035 * S],
        [-0.275 * S, anchorY + L.archSpanH * 0.26, 0.075 * S * L.depthScale],
        [-0.255 * S, anchorY + L.archSpanH * 0.62, 0.045 * S * L.depthScale],
        [-0.065 * S, anchorY + L.archSpanH * 0.94, -0.025 * S * L.depthScale],
        [0.165 * S, anchorY + L.archSpanH * 0.90, -0.085 * S * L.depthScale],
        [0.275 * S, anchorY + L.archSpanH * 0.58, -0.055 * S * L.depthScale],
        [0.215 * S, anchorY + L.archSpanH * 0.26, 0.020 * S * L.depthScale]
    ];
    const primaryRadii = [
        L.ribbonThick * 1.15,
        L.ribbonThick * 1.25,
        L.ribbonThick * 1.18,
        L.ribbonThick * 1.02,
        L.ribbonThick * 0.88,
        L.ribbonThick * 0.72,
        L.ribbonThick * 0.42
    ];
    const primaryArch = markNamedPart(makeMesh(
        'sculpture_primary_arch',
        makeTaperedTube(primaryPts, primaryRadii, 36, 12, {
            profile: 'ribbon',
            aspect: 1.55,
            widthHint: [0, 0, 1],
            capEnds: true
        }),
        matPrimary
    ));
    animGroup.add(primaryArch);
    archColliderNodes.push(primaryArch);

    const spinePts = primaryPts.slice(0, 6).map(([x, y, z], idx) => [
        x * (1.07 + idx * 0.008),
        y + (idx >= 3 ? 0.032 * S : 0.008 * S),
        z + (idx < 3 ? 0.022 * S : -0.018 * S)
    ]);
    const primarySpine = makeMesh(
        'sculpture_primary_brass_spine',
        makeTaperedTube(spinePts, [0.016 * S, 0.019 * S, 0.018 * S, 0.015 * S, 0.012 * S, 0.008 * S], 28, 8, {
            profile: 'd_trim',
            aspect: 1.2,
            widthHint: [0, 0, 1],
            capEnds: true
        }),
        matMetal
    );
    animGroup.add(primarySpine);

    const secondaryPts = [
        [0.140 * S, anchorY, -0.035 * S],
        [0.235 * S, anchorY + L.archSpanH * 0.22, -0.105 * S * L.depthScale],
        [0.210 * S, anchorY + L.archSpanH * 0.50, -0.115 * S * L.depthScale],
        [0.045 * S, anchorY + L.archSpanH * 0.68, -0.130 * S * L.depthScale],
        [-0.140 * S, anchorY + L.archSpanH * 0.56, -0.095 * S * L.depthScale]
    ];
    const secondaryRadii = [
        L.ribbonThick * 0.96,
        L.ribbonThick * 1.02,
        L.ribbonThick * 0.92,
        L.ribbonThick * 0.78,
        L.ribbonThick * 0.44
    ];
    const secondaryArc = markNamedPart(makeMesh(
        'sculpture_secondary_arc',
        makeTaperedTube(secondaryPts, secondaryRadii, 28, 10, {
            profile: 'd_trim',
            aspect: 1.38,
            widthHint: [0, 1, 0],
            capEnds: true
        }),
        matSecondary
    ));
    animGroup.add(secondaryArc);
    archColliderNodes.push(secondaryArc);

    const counterFin = makeMesh(
        'sculpture_counterweight_fin',
        bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11 * S, 0.16 * S, 0.095 * S * L.depthScale, 0.018 * S, 2, 2.4))),
        matPrimary
    );
    counterFin.position.set(0.225 * S, anchorY + L.archSpanH * 0.36, -0.110 * S * L.depthScale);
    counterFin.rotation.set(0.18, -0.32, -0.24);
    animGroup.add(counterFin);

    const bridgeStrut = makeStrutBetween(
        'sculpture_rear_tie_strut',
        [-0.185 * S, anchorY + L.archSpanH * 0.14, 0.040 * S],
        [0.180 * S, anchorY + L.archSpanH * 0.18, -0.075 * S * L.depthScale],
        [0.018 * S, 0.016 * S],
        matMetal,
        { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );
    archColliderNodes.push(bridgeStrut);

    const clampGeo = makeRoundedBox(0.115 * S, 0.068 * S, 0.110 * S * L.depthScale, 0.016 * S, 2, 2.5);
    const clampL = makeMesh('sculpture_clamp_l', clampGeo, matMetal);
    clampL.position.set(-0.145 * S, L.cradleBaseY + L.cradleH + 0.012 * S, 0.035 * S);
    clampL.rotation.z = 0.22;
    const clampR = makeMesh('sculpture_clamp_r', clampGeo, matMetal);
    clampR.position.set(0.140 * S, L.cradleBaseY + L.cradleH + 0.012 * S, -0.035 * S);
    clampR.rotation.z = -0.22;
    animGroup.add(clampL, clampR);
    clampGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const rivetCoords = [
        [-0.185 * S, L.cradleBaseY + L.cradleH + 0.018 * S, 0.078 * S * L.depthScale],
        [-0.115 * S, L.cradleBaseY + L.cradleH + 0.018 * S, 0.078 * S * L.depthScale],
        [0.105 * S, L.cradleBaseY + L.cradleH + 0.018 * S, -0.078 * S * L.depthScale],
        [0.175 * S, L.cradleBaseY + L.cradleH + 0.018 * S, -0.078 * S * L.depthScale]
    ];
    for (const [idx, [rx, ry, rz]] of rivetCoords.entries()) {
        const rivet = makeMesh(`sculpture_clamp_rivet_${idx + 1}`, rivetGeo, matPrimary);
        rivet.position.set(rx, ry, rz);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const rearMedallion = makeMesh(
        'sculpture_rear_medallion',
        makeLatheProfile([
            [0, 0],
            [0.052 * S, 0],
            [0.052 * S, 0.014 * S],
            [0.038 * S, 0.022 * S],
            [0, 0.022 * S]
        ], 16),
        matMetal
    );
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0.045 * S, anchorY + L.archSpanH * 0.67, -0.155 * S * L.depthScale);
    animGroup.add(rearMedallion);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.65 }
    }));

    const coreCrystal = markNamedPart(makeMesh(
        'sculpture_core_crystal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore * 0.68, 0))),
        matGlow,
        false
    ));
    coreCrystal.userData.allowFloat = true;

    const coreGlass = makeMesh(
        'sculpture_core_glass_shell',
        makeFaceted(new THREE.OctahedronGeometry(L.rCore * 1.04, 1)),
        matGlass,
        false
    );
    coreGlass.userData.allowFloat = true;

    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.12, 0.011 * S, 8, 24);
    const coreBandH = makeMesh('sculpture_core_band_h', coreBandGeo, matMetal);
    coreBandH.rotation.x = Math.PI * 0.5;
    coreBandH.userData.allowFloat = true;

    const coreBandV = makeMesh('sculpture_core_band_v', coreBandGeo, matMetal);
    coreBandV.rotation.y = Math.PI * 0.25;
    coreBandV.userData.allowFloat = true;
    coreBandGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.018 * S, 0.026 * S],
        [0, 0.044 * S]
    ], 12);
    const coreCapTop = makeMesh('sculpture_core_finial_top', finialGeo, matMetal);
    coreCapTop.position.set(0, L.rCore * 1.06, 0);
    coreCapTop.userData.allowFloat = true;

    const coreCapBot = makeMesh('sculpture_core_finial_bot', finialGeo, matMetal);
    coreCapBot.position.set(0, -L.rCore * 1.06, 0);
    coreCapBot.rotation.x = Math.PI;
    coreCapBot.userData.allowFloat = true;
    finialGeo.dispose();

    corePivot.add(coreCrystal, coreGlass, coreBandH, coreBandV, coreCapTop, coreCapBot);

    const ringConfigs = [
        { radius: 0.205 * S, tube: 0.011 * S, rot: [0.58, 0.12, 0.28], rpm: 14, beadR: 0.022 * S },
        { radius: 0.305 * S, tube: 0.013 * S, rot: [-0.42, 0.35, -0.52], rpm: -10, beadR: 0.026 * S },
        { radius: 0.395 * S, tube: 0.010 * S, rot: [0.82, -0.20, 0.65], rpm: 18, beadR: 0.020 * S }
    ];
    for (let i = 0; i < L.orbitCount; i++) {
        const cfg = ringConfigs[i];
        const ringPivot = markNamedPart(mountPivotAtLocal(`ring_${i + 1}_pivot`, animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: cfg.rpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, `ring_${i + 1}_offset`, { rot: cfg.rot });

        const ringGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 8, 32);
        const ringMesh = makeMesh(`sculpture_orbit_ring_${i + 1}`, ringGeo, i === 1 ? matPrimary : matMetal);
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(cfg.beadR, 10, 8);
        const beadA = makeMesh(`sculpture_orbit_node_${i + 1}_a`, beadGeo, i === 0 ? matGlow : matMetal, i !== 0);
        beadA.position.set(cfg.radius, 0, 0);
        beadA.userData.allowFloat = true;
        const beadB = makeMesh(`sculpture_orbit_node_${i + 1}_b`, beadGeo, matSecondary);
        beadB.position.set(-cfg.radius, 0, 0);
        beadB.userData.allowFloat = true;
        ringOffset.add(beadA, beadB);
        beadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.sculptureTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(baseColliderNodes, { name: 'col_sculpture_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(archColliderNodes, { name: 'col_sculpture_arch', type: 'box', parentNode: animGroup, layer: 'prop' });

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
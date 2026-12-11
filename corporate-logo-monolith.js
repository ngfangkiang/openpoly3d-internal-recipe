// Asset: corporate_logo_monolith | Pack: fintech_business | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'corporate_logo_monolith',
    name: 'Corporate Logo Monolith',
    pack: 'fintech_business',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'brand_monument'],
    sceneTags: ['corporate', 'logo', 'monolith', 'fintech', 'brand', 'showcase', 'saas'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'cobalt_chrome', 'ivory_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.04 },
        orbitRingCount: { type: 'integer', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Gold Monolith',
            values: { colorway: 'obsidian_gold', accentColor: '', extrudeDepth: 0.24, orbitRingCount: 1, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Desk Stele',
            values: { colorway: 'cobalt_chrome', accentColor: '', extrudeDepth: 0.16, orbitRingCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Executive Dual-Orbit Tower',
            values: { colorway: 'ivory_emerald', accentColor: '#FF9E2C', extrudeDepth: 0.34, orbitRingCount: 2, hasPedestal: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Telemetry Monolith',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', extrudeDepth: 0.24, orbitRingCount: 2, hasPedestal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Standalone Cobalt Emblem',
            values: { colorway: 'cobalt_chrome', accentColor: '#FF3B6B', extrudeDepth: 0.28, orbitRingCount: 1, hasPedestal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['fintech_vault_badge', 'executive_kpi_pedestal', 'holographic_stock_ticker', 'glass_award_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'cobalt_chrome', 'ivory_emerald'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.34, 0.24);
    const orbitRingCount = clampInt(options.orbitRingCount, 0, 2, 1);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, orbitRingCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        obsidian_gold: { body: '#232833', metal: '#D4A24C', trim: '#384152', plinth: '#1A1E26', glow: '#FF9E2C', glass: '#8FD3F4' },
        cobalt_chrome: { body: '#20365A', metal: '#B8C4D0', trim: '#355485', plinth: '#1C222B', glow: '#00E5FF', glass: '#AEE4FF' },
        ivory_emerald: { body: '#ECE8DF', metal: '#3B8C5A', trim: '#C6BEB0', plinth: '#262C30', glow: '#3FB950', glass: '#B8F2D8' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.17 * S : 0;
    const footPadH = 0.045 * S;
    const collarH = 0.065 * S;
    const slabH = 0.96 * S;
    const slabBaseY = plinthH + footPadH + collarH - 0.018 * S;

    const L = strictLayout({
        S,
        plinthW: 0.86 * S,
        plinthH,
        plinthD: 0.62 * S,
        footPadW: 0.66 * S,
        footPadH,
        footPadD: (extrudeDepth + 0.16) * S,
        collarW: 0.58 * S,
        collarH,
        collarD: (extrudeDepth + 0.09) * S,
        slabW: 0.62 * S,
        slabTopW: 0.50 * S,
        slabH,
        slabD: extrudeDepth * S,
        slabBaseY,
        bodyCenterY: slabBaseY + slabH * 0.5,
        emblemY: slabBaseY + slabH * 0.61,
        rEmblemOuter: 0.168 * S,
        rEmblemInner: 0.118 * S,
        rCore: 0.088 * S,
        rRing1: 0.48 * S,
        rRing2: 0.57 * S,
        rOrb: 0.026 * S,
        rStud: 0.017 * S
    });

    const matBody = makeMat('mat_mono_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.18
    });
    const matMetal = makeMat('mat_mono_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_mono_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.18, microKind: 'panel_lines'
    });
    const matPlinth = makeMat('mat_mono_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mono_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mono_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mono_body) matByName.mat_mono_body.color.set(p.body);
        if (matByName.mat_mono_metal) matByName.mat_mono_metal.color.set(p.metal);
        if (matByName.mat_mono_trim) matByName.mat_mono_trim.color.set(p.trim);
        if (matByName.mat_mono_plinth) matByName.mat_mono_plinth.color.set(p.plinth);
        if (matByName.mat_mono_glass) matByName.mat_mono_glass.color.set(p.glass);
        if (matByName.mat_mono_glow) {
            matByName.mat_mono_glow.color.set(g);
            setDayEmissive(matByName.mat_mono_glow, g, 0.38);
            setNightEmissive(matByName.mat_mono_glow, g, 1.55);
        }
    });

    if (hasPedestal) {
        const plinthBase = markNamedPart(makeMesh(
            'monolith_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH * 0.76, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthBase.position.set(0, L.plinthH * 0.38 + 0.018 * S, 0);
        animGroup.add(plinthBase);

        const plinthDeck = markNamedPart(makeMesh(
            'monolith_plinth_deck',
            makeRoundedBox(L.plinthW - 0.06 * S, L.plinthH * 0.28, L.plinthD - 0.06 * S, 0.016 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        plinthDeck.position.set(0, L.plinthH - L.plinthH * 0.14 + 0.008 * S, 0);
        animGroup.add(plinthDeck);

        const footGeo = makeRoundedBox(0.11 * S, 0.030 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`monolith_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.41), 0.015 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'monolith_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_mono_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F141D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('APEX CORP', 36, h * 0.38, w - 120);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px sans-serif';
            ctx2d.fillText('GLOBAL CAPITAL · EST 2026', 36, h * 0.70, w - 120);
            ctx2d.fillRect(w - 58, 34, 18, h - 68);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('monolith_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.070 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const footPad = markNamedPart(makeMesh(
        'monolith_foot_pad',
        makeRoundedBox(L.footPadW, L.footPadH, L.footPadD, 0.014 * S, 2, roleProfile.smoothness),
        matPlinth
    ));
    footPad.position.set(0, L.plinthH + L.footPadH * 0.5 - (hasPedestal ? 0.008 * S : 0), 0);
    animGroup.add(footPad);

    const collarLower = markNamedPart(makeMesh(
        'monolith_collar_lower',
        makeRoundedBox(L.collarW, L.collarH * 0.62, L.collarD, 0.014 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    collarLower.position.set(0, L.plinthH + L.footPadH + L.collarH * 0.26 - 0.010 * S, 0);
    const collarUpper = makeMesh(
        'monolith_collar_upper',
        makeRoundedBox(L.collarW - 0.04 * S, L.collarH * 0.46, L.collarD - 0.03 * S, 0.012 * S, 2, roleProfile.smoothness),
        matTrim
    );
    collarUpper.position.set(0, L.plinthH + L.footPadH + L.collarH * 0.72 - 0.012 * S, 0);
    animGroup.add(collarLower, collarUpper);

    const hwB = L.slabW * 0.5 - 0.016 * S;
    const hwT = L.slabTopW * 0.5 - 0.016 * S;
    const hh = L.slabH * 0.5 - 0.016 * S;
    const slabProfile = [
        [-hwB, -hh],
        [hwB, -hh],
        [hwB, hh * 0.68],
        [hwT, hh],
        [-hwT, hh],
        [-hwB, hh * 0.68]
    ];
    const slabBevel = 0.016 * S;
    const monolithBody = markNamedPart(makeMesh(
        'monolith_body_slab',
        makeBeveledExtrude(slabProfile, L.slabD - 2 * slabBevel, slabBevel, {
            axis: 'z', bevelSegments: 3, cornerRadius: 0.022 * S
        }),
        matBody
    ));
    monolithBody.position.set(0, L.bodyCenterY, 0);
    animGroup.add(monolithBody);

    const crownCap = markNamedPart(makeMesh(
        'monolith_crown_cap',
        makeRoundedBox(L.slabTopW + 0.03 * S, 0.056 * S, L.slabD + 0.024 * S, 0.016 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    crownCap.position.set(0, L.slabBaseY + L.slabH + 0.014 * S, 0);
    animGroup.add(crownCap);

    const topMedallion = makeMesh(
        'monolith_top_medallion',
        makeRoundedBox(L.slabTopW * 0.62, 0.022 * S, L.slabD * 0.56, 0.008 * S, 2, roleProfile.smoothness),
        matTrim
    );
    topMedallion.position.set(0, L.slabBaseY + L.slabH + 0.046 * S, 0);
    animGroup.add(topMedallion);

    const sideFinGeo = makeRoundedBox(0.036 * S, L.slabH * 0.58, L.slabD * 0.54, 0.012 * S, 2, roleProfile.smoothness);
    const sideChannelGeoL = makeRecessedPanel(0.040 * S, L.slabH * 0.44, L.slabD * 0.34, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+x' });
    const sideChannelGeoR = makeRecessedPanel(0.040 * S, L.slabH * 0.44, L.slabD * 0.34, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '-x' });
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`monolith_side_fin_${sx > 0 ? 'l' : 'r'}`, sideFinGeo, matMetal);
        fin.position.set(sx * (L.slabW * 0.5 + 0.006 * S), L.bodyCenterY - 0.04 * S, 0);
        animGroup.add(fin);

        const channel = makeMesh(
            `monolith_side_channel_${sx > 0 ? 'l' : 'r'}`,
            sx > 0 ? sideChannelGeoL : sideChannelGeoR,
            matTrim
        );
        channel.position.set(sx * (L.slabW * 0.5 + 0.018 * S), L.bodyCenterY - 0.04 * S, 0);
        animGroup.add(channel);
    }
    sideFinGeo.dispose();
    sideChannelGeoL.dispose();
    sideChannelGeoR.dispose();

    const frontRecessD = 0.056 * S;
    const frontRecessDepth = 0.028 * S;
    const frontRecessZ = L.slabD * 0.5 + 0.008 * S;
    const frontRecess = markNamedPart(makeMesh(
        'monolith_front_recess',
        makeRecessedPanel(L.slabW * 0.74, L.slabH * 0.48, frontRecessD, 0.032 * S, frontRecessDepth, 0.008 * S),
        matTrim
    ));
    frontRecess.position.set(0, L.emblemY, frontRecessZ);
    animGroup.add(frontRecess);

    const glassPlate = makeMesh(
        'monolith_front_glass',
        makeRoundedBox(L.slabW * 0.64, L.slabH * 0.40, 0.010 * S, 0.004 * S, 2, 2.5),
        matGlass,
        false
    );
    glassPlate.position.set(0, L.emblemY, frontRecessZ + frontRecessD * 0.5 - 0.016 * S);
    animGroup.add(glassPlate);

    const hexPts = (rad, cw) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (cw ? -1 : 1) * (i * Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };
    const emblemRingZ = frontRecessZ + frontRecessD * 0.5 - 0.004 * S;
    const emblemRing = markNamedPart(makeMesh(
        'monolith_emblem_ring',
        makeBeveledExtrude(hexPts(L.rEmblemOuter, false), 0.022 * S, 0.006 * S, {
            axis: 'z', bevelSegments: 2, cornerRadius: 0.010 * S, holes: [hexPts(L.rEmblemInner, true)]
        }),
        matMetal
    ));
    emblemRing.position.set(0, L.emblemY, emblemRingZ);
    animGroup.add(emblemRing);

    const chevronGeo = makeRoundedBox(0.036 * S, 0.14 * S, 0.026 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const bar = makeMesh(`monolith_emblem_chevron_${sx > 0 ? 'l' : 'r'}`, chevronGeo, matMetal);
        bar.position.set(sx * 0.068 * S, L.emblemY - 0.032 * S, emblemRingZ + 0.004 * S);
        bar.rotation.z = sx * 0.34;
        animGroup.add(bar);
    }
    chevronGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emblemY + 0.014 * S, emblemRingZ + 0.032 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const corePrism = makeMesh(
        'monolith_core_prism',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    );
    const coreFrameGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.011 * S, 8, 4);
    const coreFrame = makeMesh('monolith_core_frame', coreFrameGeo, matMetal);
    coreFrame.rotation.z = Math.PI * 0.25;
    corePivot.add(corePrism, coreFrame);
    coreFrameGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`monolith_bezel_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(
                sx * (L.slabW * 0.34),
                L.emblemY + sy * (L.slabH * 0.21),
                frontRecessZ + frontRecessD * 0.5 + 0.002 * S
            );
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    const matBrandDecal = makeCanvasDecal('mat_mono_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('APEX · FINTECH', w * 0.5, h * 0.38, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.16, h * 0.68, w * 0.68, 12);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('monolith_front_brand_decal', monolithBody, matBrandDecal, [L.slabW * 0.62, 0.13 * S], {
        face: '+z', offsetUV: [0, -0.30 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearRecessD = 0.048 * S;
    const rearRecessZ = -(L.slabD * 0.5 + 0.006 * S);
    const rearRecess = markNamedPart(makeMesh(
        'monolith_rear_recess',
        makeRecessedPanel(L.slabW * 0.66, L.slabH * 0.56, rearRecessD, 0.028 * S, 0.020 * S, 0.006 * S),
        matTrim
    ));
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.bodyCenterY + 0.03 * S, rearRecessZ);
    animGroup.add(rearRecess);

    const rearSpine = makeMesh(
        'monolith_rear_spine',
        makeRoundedBox(0.088 * S, L.slabH * 0.80, 0.038 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    );
    rearSpine.position.set(0, L.bodyCenterY - 0.02 * S, rearRecessZ - 0.014 * S);
    animGroup.add(rearSpine);

    const louverGeo = makeRoundedBox(L.slabW * 0.50, 0.026 * S, 0.022 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`monolith_rear_louver_${i + 1}`, louverGeo, matPlinth);
        louver.position.set(0, L.bodyCenterY + (0.14 - i * 0.11) * S, rearRecessZ - 0.012 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const rearStatusLed = makeMesh(
        'monolith_rear_status_led',
        makeRoundedBox(0.026 * S, 0.22 * S, 0.016 * S, 0.005 * S, 2, 2.4),
        matGlow,
        false
    );
    rearStatusLed.position.set(0, L.bodyCenterY + 0.06 * S, rearRecessZ - 0.032 * S);
    animGroup.add(rearStatusLed);

    if (orbitRingCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.emblemY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.018 * S, 8, 32);
        const ring1Mesh = makeMesh('monolith_orbit_ring_1', ring1Geo, matMetal);
        ring1Mesh.rotation.set(0.52, 0, 0.24);
        ring1Pivot.add(ring1Mesh);
        ring1Geo.dispose();

        const orbGeo = new THREE.SphereGeometry(L.rOrb, 10, 8);
        for (const [idx, sgn] of [-1, 1].entries()) {
            const node = makeMesh(`monolith_orbit_node_1_${idx + 1}`, orbGeo, matGlow, false);
            node.position.set(sgn * L.rRing1 * Math.cos(0.24), sgn * L.rRing1 * Math.sin(0.24), 0);
            ring1Pivot.add(node);
        }
        orbGeo.dispose();
    }

    if (orbitRingCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.emblemY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.015 * S, 8, 36);
        const ring2Mesh = makeMesh('monolith_orbit_ring_2', ring2Geo, matTrim);
        ring2Mesh.rotation.set(-0.48, 0, -0.32);
        ring2Pivot.add(ring2Mesh);
        ring2Geo.dispose();

        const orb2Geo = new THREE.OctahedronGeometry(L.rOrb * 1.1, 0);
        const orb2Facet = bakeConvexEdgeHighlight(makeFaceted(orb2Geo));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const node = makeMesh(`monolith_orbit_node_2_${idx + 1}`, orb2Facet, matMetal);
            node.position.set(sgn * L.rRing2 * Math.cos(-0.32), sgn * L.rRing2 * Math.sin(-0.32), 0);
            ring2Pivot.add(node);
        }
        orb2Facet.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.slabBaseY + L.slabH + 0.18 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_monolith_main', type: 'box', parentNode: animGroup, layer: 'prop'
    });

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
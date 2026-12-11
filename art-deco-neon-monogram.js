// Asset: art_deco_neon_monogram | Pack: typography_3d | OpenPoly3D V1.0 Recipe
// Interlocking Art-Deco "A·D" neon monogram with 3-tier ziggurat plinth, rear transformer & sunburst halo.

export const meta = {
    id: 'art_deco_neon_monogram',
    name: 'Interlocking Art-Deco Neon Monogram',
    pack: 'typography_3d',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'art_deco_signage'],
    sceneTags: ['typography', 'monogram', 'art_deco', 'neon', 'showcase', 'gilded', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gatsby_gold', options: ['gatsby_gold', 'emerald_deco', 'midnight_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        sunburstRays: { type: 'number', group: 'structure', default: 6, min: 0, max: 10, step: 2 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gatsby Gold Monogram',
            values: { colorway: 'gatsby_gold', accentColor: '', extrudeDepth: 0.18, sunburstRays: 6, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Chrome Emblem',
            values: { colorway: 'midnight_chrome', accentColor: '', extrudeDepth: 0.14, sunburstRays: 0, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Emerald Sunburst',
            values: { colorway: 'emerald_deco', accentColor: '', extrudeDepth: 0.26, sunburstRays: 10, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Midnight Neon Marquee',
            values: { colorway: 'gatsby_gold', accentColor: '#00E5FF', extrudeDepth: 0.18, sunburstRays: 8, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ruby Deco Crest',
            values: { colorway: 'emerald_deco', accentColor: '#FF3B6B', extrudeDepth: 0.22, sunburstRays: 4, hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'art_deco_brass_ampersand',
        'neon_marquee_arrow_sign',
        'gilded_serif_crest_badge',
        'chrome_ribbon_numeral_set'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gatsby_gold', 'emerald_deco', 'midnight_chrome'], 'gatsby_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const sunburstRays = clampInt(options.sunburstRays, 0, 10, 6);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, sunburstRays, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        gatsby_gold: { enamel: '#1E222B', brass: '#D4A24C', plinth: '#2B303A', velvet: '#5E1E2B', glow: '#FF9E2C' },
        emerald_deco: { enamel: '#153B34', brass: '#DFB968', plinth: '#232B2D', velvet: '#1C4B40', glow: '#00E5FF' },
        midnight_chrome: { enamel: '#1A243B', brass: '#B8C4D0', plinth: '#252A34', velvet: '#2E3A54', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.gatsby_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.44 * S,
        stepMidW: 0.64 * S,
        stepMidH: 0.055 * S,
        stepMidD: 0.34 * S,
        stepTopW: 0.50 * S,
        stepTopH: 0.042 * S,
        stepTopD: 0.26 * S,
        riserH: 0.13 * S,
        frameW: 0.76 * S,
        frameH: 0.84 * S,
        frameD: extrudeDepth * S,
        frameWall: 0.078 * S,
        monoY: hasPedestal ? (0.14 + 0.055 + 0.042 + 0.11 + 0.42) * S : 0,
        rNeon: 0.013 * S,
        rClip: 0.008 * S,
        rCore: 0.068 * S,
        rRing: 0.48 * S
    });

    const matEnamel = makeMat('mat_deco_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.75, hdrClearcoatRoughness: 0.14
    });
    const matBrass = makeMat('mat_deco_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_deco_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matVelvet = makeMat('mat_deco_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_deco_glass', 'glass_clear', {
        color: '#E8F6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matNeon = makeMat('mat_deco_neon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matCore = makeMat('mat_deco_core', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.08, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gatsby_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_deco_enamel) matByName.mat_deco_enamel.color.set(p.enamel);
        if (matByName.mat_deco_brass) matByName.mat_deco_brass.color.set(p.brass);
        if (matByName.mat_deco_plinth) matByName.mat_deco_plinth.color.set(p.plinth);
        if (matByName.mat_deco_velvet) matByName.mat_deco_velvet.color.set(p.velvet);
        if (matByName.mat_deco_neon) {
            matByName.mat_deco_neon.color.set(g);
            setDayEmissive(matByName.mat_deco_neon, g, 0.42);
            setNightEmissive(matByName.mat_deco_neon, g, 1.85);
        }
        if (matByName.mat_deco_core) {
            setDayEmissive(matByName.mat_deco_core, g, 0.35);
            setNightEmissive(matByName.mat_deco_core, g, 1.65);
        }
    });

    const smoothVal = Math.max(2.35, roleProfile.smoothness);
    const decoOctPts = (hw, hh, ch) => [
        [-hw + ch, -hh], [hw - ch, -hh], [hw, -hh + ch], [hw, hh - ch],
        [hw - ch, hh], [-hw + ch, hh], [-hw, hh - ch], [-hw, -hh + ch]
    ];

    if (hasPedestal) {
        const plinthBase = markNamedPart(makeMesh(
            'monogram_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, smoothVal),
            matPlinth
        ));
        plinthBase.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
        animGroup.add(plinthBase);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.095 * S, 0.008 * S, 2, smoothVal);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`monogram_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const stepMid = markNamedPart(makeMesh(
            'monogram_plinth_tier_mid',
            makeRoundedBox(L.stepMidW, L.stepMidH, L.stepMidD, 0.014 * S, 2, smoothVal),
            matBrass
        ));
        stepMid.position.set(0, L.plinthH + 0.018 * S + L.stepMidH * 0.5 - 0.004 * S, 0);
        animGroup.add(stepMid);

        const stepTop = markNamedPart(makeMesh(
            'monogram_plinth_tier_top',
            makeRoundedBox(L.stepTopW, L.stepTopH, L.stepTopD, 0.012 * S, 2, smoothVal),
            matVelvet
        ));
        stepTop.position.set(0, L.plinthH + 0.018 * S + L.stepMidH + L.stepTopH * 0.5 - 0.008 * S, 0);
        animGroup.add(stepTop);

        const plaqueBezel = markNamedPart(makeMesh(
            'monogram_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, smoothVal),
            matBrass
        ));
        mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_deco_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12151C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 3;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 46px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('A · D  1929', w * 0.5, h * 0.44, w - 76);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 20px sans-serif';
            ctx2d.fillText('ART DECO NEON EDITION', w * 0.5, h * 0.74, w - 84);
        }, {
            width: 512, height: 160, roughness: 0.24, metalness: 0.12,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('monogram_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const transformer = markNamedPart(makeMesh(
            'monogram_rear_transformer',
            makeRecessedPanel(0.30 * S, 0.095 * S, 0.055 * S, 0.022 * S, 0.020 * S, 0.006 * S),
            matEnamel
        ));
        transformer.rotation.y = Math.PI;
        mountOnBounds(transformer, plinthBase, '-z', 0.010 * S, [0, 0, 0], animGroup);

        const riserBaseY = L.plinthH + 0.018 * S + L.stepMidH + L.stepTopH - 0.014 * S;
        const riserTopY = L.monoY - L.frameH * 0.5 + 0.032 * S;
        for (const sx of [-1, 1]) {
            const riser = markNamedPart(makeMesh(
                `monogram_riser_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.068 * S, L.riserH, 0.088 * S, 0.012 * S, 2, smoothVal),
                matBrass
            ));
            riser.position.set(sx * 0.16 * S, (riserBaseY + riserTopY) * 0.5, 0);
            animGroup.add(riser);

            makeStrutBetween(
                `monogram_rear_conduit_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.085 * S, L.plinthH * 0.65, -L.plinthD * 0.5 - 0.025 * S],
                [sx * 0.11 * S, L.monoY - 0.18 * S, -L.frameD * 0.46],
                [0.012 * S, 0.010 * S],
                matBrass,
                { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    const outerPts = decoOctPts(L.frameW * 0.5, L.frameH * 0.5, 0.16 * S);
    const innerPts = decoOctPts(L.frameW * 0.5 - L.frameWall, L.frameH * 0.5 - L.frameWall, 0.13 * S).reverse();
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.frameD * 0.72, 0.016 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 3, holes: [innerPts]
    }), 0.16);
    const outerFrame = markNamedPart(makeMesh('monogram_outer_frame', frameGeo, matEnamel));
    outerFrame.position.set(0, L.monoY, 0);
    animGroup.add(outerFrame);

    const trimOuterPts = decoOctPts(L.frameW * 0.5 - 0.016 * S, L.frameH * 0.5 - 0.016 * S, 0.15 * S);
    const trimInnerPts = decoOctPts(L.frameW * 0.5 - 0.044 * S, L.frameH * 0.5 - 0.044 * S, 0.14 * S).reverse();
    const trimGeo = makeBeveledExtrude(trimOuterPts, L.frameD * 0.84, 0.008 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2, holes: [trimInnerPts]
    });
    const brassBezel = markNamedPart(makeMesh('monogram_brass_bezel', trimGeo, matBrass));
    brassBezel.position.set(0, L.monoY, 0);
    animGroup.add(brassBezel);

    const finialGeo = makeBeveledExtrude([
        [-0.028 * S, -0.048 * S], [0.028 * S, -0.048 * S], [0.042 * S, 0],
        [0.028 * S, 0.048 * S], [-0.028 * S, 0.048 * S], [-0.042 * S, 0]
    ], L.frameD * 0.54, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 });
    const finialCoords = [
        ['t', 0, L.frameH * 0.5 + 0.016 * S, 0],
        ['b', 0, -L.frameH * 0.5 - 0.016 * S, 0],
        ['l', L.frameW * 0.5 + 0.016 * S, 0, Math.PI * 0.5],
        ['r', -L.frameW * 0.5 - 0.016 * S, 0, Math.PI * 0.5]
    ];
    for (const [tag, fx, fy, rotZ] of finialCoords) {
        const finial = makeMesh(`monogram_frame_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(fx, L.monoY + fy, 0);
        finial.rotation.z = rotZ;
        animGroup.add(finial);
    }
    finialGeo.dispose();

    const rearSpine = markNamedPart(makeMesh(
        'monogram_rear_spine',
        makeRoundedBox(0.32 * S, 0.44 * S, 0.048 * S, 0.014 * S, 2, smoothVal),
        matEnamel
    ));
    rearSpine.position.set(0, L.monoY, -L.frameD * 0.36);
    animGroup.add(rearSpine);

    const rearVent = markNamedPart(makeMesh(
        'monogram_rear_vent',
        makeRecessedPanel(0.24 * S, 0.28 * S, 0.036 * S, 0.024 * S, 0.018 * S, 0.006 * S),
        matBrass
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.monoY, -L.frameD * 0.36 - 0.024 * S);
    animGroup.add(rearVent);

    const matMedallion = makeCanvasDecal('mat_deco_maker_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2029';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AD', w * 0.5, h * 0.46, w * 0.62);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('NO. 01', w * 0.5, h * 0.72, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.42 });
    mountSurfaceDecal('monogram_rear_seal', rearSpine, matMedallion, [0.14 * S, 0.14 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.022 * S, parent: animGroup
    });

    const bridgeTargets = [
        ['t', [0, L.monoY + L.frameH * 0.5 - L.frameWall * 0.6, 0], [0, L.monoY + 0.24 * S, -L.frameD * 0.18]],
        ['b', [0, L.monoY - L.frameH * 0.5 + L.frameWall * 0.6, 0], [0, L.monoY - 0.24 * S, -L.frameD * 0.18]],
        ['l', [L.frameW * 0.5 - L.frameWall * 0.6, L.monoY, 0], [0.16 * S, L.monoY, -L.frameD * 0.18]],
        ['r', [-L.frameW * 0.5 + L.frameWall * 0.6, L.monoY, 0], [-0.16 * S, L.monoY, -L.frameD * 0.18]]
    ];
    for (const [tag, pA, pB] of bridgeTargets) {
        makeStrutBetween(`monogram_anchor_strut_${tag}`, pA, pB, 0.015 * S, matBrass, {
            embed: 0.020 * S, radialSeg: 8, parent: animGroup
        });
    }

    const zLetterA = 0.022 * S;
    const letterADepth = 0.056 * S;
    const legLeftPts = [
        [-0.24 * S, -0.27 * S], [-0.16 * S, -0.27 * S], [0.02 * S, 0.25 * S], [-0.055 * S, 0.25 * S]
    ];
    const legRightPts = [
        [0.16 * S, -0.27 * S], [0.24 * S, -0.27 * S], [0.055 * S, 0.25 * S], [-0.02 * S, 0.25 * S]
    ];
    const letterALegL = markNamedPart(makeMesh(
        'monogram_letter_a_leg_l',
        bakeConvexEdgeHighlight(makeBeveledExtrude(legLeftPts, letterADepth, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14),
        matBrass
    ));
    letterALegL.position.set(0, L.monoY, zLetterA);
    const letterALegR = markNamedPart(makeMesh(
        'monogram_letter_a_leg_r',
        bakeConvexEdgeHighlight(makeBeveledExtrude(legRightPts, letterADepth, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14),
        matBrass
    ));
    letterALegR.position.set(0, L.monoY, zLetterA);

    const apexPts = [[-0.068 * S, 0.22 * S], [0.068 * S, 0.22 * S], [0, 0.31 * S]];
    const letterAApex = makeMesh(
        'monogram_letter_a_apex',
        makeBeveledExtrude(apexPts, letterADepth + 0.010 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }),
        matBrass
    );
    letterAApex.position.set(0, L.monoY, zLetterA + 0.005 * S);

    const crossBarTop = makeMesh(
        'monogram_letter_a_bar_top',
        makeRoundedBox(0.28 * S, 0.044 * S, letterADepth + 0.014 * S, 0.009 * S, 2, smoothVal),
        matBrass
    );
    crossBarTop.position.set(0, L.monoY - 0.03 * S, zLetterA + 0.010 * S);

    const crossBarBot = makeMesh(
        'monogram_letter_a_bar_bot',
        makeRoundedBox(0.32 * S, 0.028 * S, letterADepth + 0.006 * S, 0.007 * S, 2, smoothVal),
        matEnamel
    );
    crossBarBot.position.set(0, L.monoY - 0.088 * S, zLetterA + 0.004 * S);
    animGroup.add(letterALegL, letterALegR, letterAApex, crossBarTop, crossBarBot);

    const zLetterD = -0.026 * S;
    const dSpine = markNamedPart(makeMesh(
        'monogram_letter_d_spine',
        makeRoundedBox(0.064 * S, 0.50 * S, 0.056 * S, 0.012 * S, 2, smoothVal),
        matEnamel
    ));
    dSpine.position.set(-0.15 * S, L.monoY, zLetterD);
    animGroup.add(dSpine);

    for (const sy of [-1, 1]) {
        const serif = makeMesh(
            `monogram_letter_d_serif_${sy > 0 ? 't' : 'b'}`,
            makeRoundedBox(0.16 * S, 0.044 * S, 0.064 * S, 0.010 * S, 2, smoothVal),
            matBrass
        );
        serif.position.set(-0.11 * S, L.monoY + sy * 0.235 * S, zLetterD);
        animGroup.add(serif);
    }

    const dArchPts = [
        [-0.14 * S, L.monoY + 0.235 * S, zLetterD],
        [0.05 * S, L.monoY + 0.235 * S, zLetterD - 0.010 * S],
        [0.21 * S, L.monoY + 0.14 * S, zLetterA + 0.036 * S],
        [0.25 * S, L.monoY, zLetterA + 0.044 * S],
        [0.21 * S, L.monoY - 0.14 * S, zLetterA + 0.036 * S],
        [0.05 * S, L.monoY - 0.235 * S, zLetterD - 0.010 * S],
        [-0.14 * S, L.monoY - 0.235 * S, zLetterD]
    ];
    const dArchGeo = makeTaperedTube(dArchPts, 0.028 * S, 24, 8, {
        profile: 'rect', aspect: 0.78, widthHint: [0, 0, 1], capEnds: true
    });
    const letterDArch = markNamedPart(makeMesh('monogram_letter_d_arch', dArchGeo, matEnamel));
    animGroup.add(letterDArch);

    const neonAPts = [
        [-0.20 * S, L.monoY - 0.25 * S, zLetterA + 0.044 * S],
        [-0.10 * S, L.monoY, zLetterA + 0.046 * S],
        [0, L.monoY + 0.265 * S, zLetterA + 0.050 * S],
        [0.10 * S, L.monoY, zLetterA + 0.046 * S],
        [0.20 * S, L.monoY - 0.25 * S, zLetterA + 0.044 * S]
    ];
    const neonATube = markNamedPart(makeMesh(
        'monogram_neon_tube_a',
        makeTaperedTube(neonAPts, L.rNeon, 22, 8, { profile: 'round', capEnds: true }),
        matNeon,
        false
    ));
    const neonAGlass = makeMesh(
        'monogram_neon_sleeve_a',
        makeTaperedTube(neonAPts, L.rNeon * 1.38, 18, 8, { profile: 'round', capEnds: true }),
        matGlass,
        false
    );
    animGroup.add(neonATube, neonAGlass);

    const neonDPts = dArchPts.map(([px, py, pz]) => [px, py, pz + 0.036 * S]);
    const neonDTube = markNamedPart(makeMesh(
        'monogram_neon_tube_d',
        makeTaperedTube(neonDPts, L.rNeon * 0.94, 24, 8, { profile: 'round', capEnds: true }),
        matNeon,
        false
    ));
    animGroup.add(neonDTube);

    const clipGeo = new THREE.CylinderGeometry(L.rClip, L.rClip, 0.042 * S, 8);
    clipGeo.rotateX(Math.PI * 0.5);
    const clipCoords = [
        ['a1', -0.17 * S, L.monoY - 0.16 * S, zLetterA + 0.024 * S],
        ['a2', 0.17 * S, L.monoY - 0.16 * S, zLetterA + 0.024 * S],
        ['a3', 0, L.monoY + 0.22 * S, zLetterA + 0.030 * S],
        ['d1', 0.22 * S, L.monoY + 0.12 * S, zLetterA + 0.052 * S],
        ['d2', 0.24 * S, L.monoY, zLetterA + 0.060 * S],
        ['d3', 0.22 * S, L.monoY - 0.12 * S, zLetterA + 0.052 * S]
    ];
    for (const [tag, cx, cy, cz] of clipCoords) {
        const clip = makeMesh(`monogram_neon_clip_${tag}`, clipGeo, matBrass);
        clip.position.set(cx, cy, cz);
        animGroup.add(clip);
    }
    clipGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.monoY - 0.03 * S, zLetterA + 0.068 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    }));
    const coreGem = makeMesh(
        'monogram_core_diamond',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18),
        matCore,
        false
    );
    coreGem.scale.set(0.82, 1.18, 0.62);
    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.12, 0.010 * S, 8, 16);
    const coreRing = makeMesh('monogram_core_bezel', coreRingGeo, matBrass);
    corePivot.add(coreGem, coreRing);
    coreRingGeo.dispose();

    if (sunburstRays > 0) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.monoY, -0.012 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const haloGeo = new THREE.TorusGeometry(L.rRing, 0.015 * S, 8, 32);
        const haloMesh = markNamedPart(makeMesh('monogram_sunburst_halo', haloGeo, matBrass));
        ringPivot.add(haloMesh);
        haloGeo.dispose();

        const rayPts = [
            [-0.022 * S, 0], [0.022 * S, 0], [0.014 * S, 0.12 * S], [0, 0.175 * S], [-0.014 * S, 0.12 * S]
        ];
        const rayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rayPts, 0.022 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
        }), 0.15);

        for (let i = 0; i < sunburstRays; i++) {
            const ang = (i / sunburstRays) * Math.PI * 2 + Math.PI / sunburstRays;
            const ray = makeMesh(`monogram_sunburst_ray_${i + 1}`, rayGeo, i % 2 === 0 ? matBrass : matEnamel);
            const rBase = L.rRing - 0.018 * S;
            ray.position.set(Math.cos(ang) * rBase, Math.sin(ang) * rBase, 0);
            ray.rotation.z = ang - Math.PI * 0.5;
            ringPivot.add(ray);
        }
        rayGeo.dispose();
    }

    const labelY = L.monoY + L.frameH * 0.5 + (sunburstRays > 0 ? 0.24 * S : 0.12 * S);
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_monogram_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}
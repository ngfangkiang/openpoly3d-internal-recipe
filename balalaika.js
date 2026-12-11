// Asset: balalaika | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Russian Prima Balalaika with vaulted stave-ribbed triangular body, inlaid folk rosette,
// 3-string asymmetric peghead, optional silk folk ribbon, and A-frame stage display stand.

export const meta = {
    id: 'balalaika',
    name: 'Prima Balalaika',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['musical_instrument', 'stage_display', 'night_accent_light'],
    sceneTags: ['balalaika', 'instrument', 'music', 'stage', 'folk', 'wood', 'acoustic', 'vinyl_chibi'],
    region: ['eastern_europe'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'khokhloma_folk',
            options: ['khokhloma_folk', 'spruce_concert', 'midnight_stage']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 0.40, min: 0.34, max: 0.48, step: 0.02 },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        hasFolkRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Khokhloma Stage Hero',
            values: {
                colorway: 'khokhloma_folk', accentColor: '', bodyWidth: 0.40,
                hasStageStand: true, hasFolkRibbon: true, nightMode: false, scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Cradle Prima',
            values: {
                colorway: 'spruce_concert', accentColor: '', bodyWidth: 0.34,
                hasStageStand: false, hasFolkRibbon: false, nightMode: false, scale: 0.85
            }
        },
        grand_max: {
            label: 'Concert Grand Balalaika',
            values: {
                colorway: 'khokhloma_folk', accentColor: '', bodyWidth: 0.48,
                hasStageStand: true, hasFolkRibbon: true, nightMode: false, scale: 1.15
            }
        },
        night_or_state: {
            label: 'Midnight Stage Spotlight',
            values: {
                colorway: 'midnight_stage', accentColor: '#FF9E2C', bodyWidth: 0.42,
                hasStageStand: true, hasFolkRibbon: true, nightMode: true, scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Clean Concert Stand',
            values: {
                colorway: 'spruce_concert', accentColor: '#00E5FF', bodyWidth: 0.38,
                hasStageStand: true, hasFolkRibbon: false, nightMode: false, scale: 1.05
            }
        }
    },
    relatedAssets: ['stage_acoustic_guitar_stand', 'folk_accordion_case', 'vintage_stage_microphone', 'concert_music_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['khokhloma_folk', 'spruce_concert', 'midnight_stage'], 'khokhloma_folk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.34, 0.48, 0.40);
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const hasFolkRibbon = options.hasFolkRibbon !== undefined ? Boolean(options.hasFolkRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, hasStageStand, hasFolkRibbon, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        khokhloma_folk: {
            spruce: '#E2B97B', darkWood: '#5A311B', lacquer: '#8F1D24',
            ebony: '#2A2524', brass: '#D4A24C', steel: '#C8D2DC',
            ribbon: '#C93B4B', pad: '#2E323A', standWood: '#6E4726',
            pearl: '#FFF6E5', glow: '#FF9E2C'
        },
        spruce_concert: {
            spruce: '#E8CC99', darkWood: '#7A4D2A', lacquer: '#4A2B18',
            ebony: '#252326', brass: '#D8AF58', steel: '#D0D8E2',
            ribbon: '#2F6FD6', pad: '#363A42', standWood: '#8A5C34',
            pearl: '#FFF9EE', glow: '#FFF2A6'
        },
        midnight_stage: {
            spruce: '#C89E68', darkWood: '#2E2326', lacquer: '#1E2430',
            ebony: '#1A1C22', brass: '#E0AE50', steel: '#C2D0DE',
            ribbon: '#C93B4B', pad: '#22262E', standWood: '#3A3238',
            pearl: '#F2EFE6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.khokhloma_folk;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyW: bodyWidth * S,
        halfW: bodyWidth * 0.5 * S,
        bodyH: bodyWidth * 1.04 * S,
        bodyD: 0.145 * S,
        sbThick: 0.020 * S,
        sbBevel: 0.006 * S,
        zFront: 0.016 * S,
        neckLen: 0.355 * S,
        headLen: 0.115 * S,
        headTiltX: -0.20,
        rHole: 0.023 * S,
        rPin: 0.0055 * S,
        rPost: 0.0042 * S,
        rString: 0.0019 * S,
        instBaseY: (hasStageStand ? 0.155 : 0.052) * S,
        instZ: (hasStageStand ? 0.025 : 0.0) * S,
        tiltX: hasStageStand ? -0.15 : -0.07,
        standSpreadX: bodyWidth * 0.52 * S,
        standFrontZ: 0.14 * S,
        standRearZ: -0.25 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matSpruce = makeMat('mat_balalaika_spruce', 'wood_natural', {
        color: pal.spruce, roughness: 0.64, metalness: 0.02
    });
    const matDarkWood = makeMat('mat_balalaika_darkwood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.72, metalness: 0.03
    });
    const matStandWood = makeMat('mat_balalaika_standwood', 'wood_natural', {
        color: pal.standWood, roughness: 0.74, metalness: 0.02
    });
    const matLacquer = makeMat('mat_balalaika_lacquer', 'secondary_trim', {
        color: pal.lacquer, roughness: 0.30, metalness: 0.06, clearcoat: 0.42, clearcoatRoughness: 0.24
    });
    const matEbony = makeMat('mat_balalaika_ebony', 'primary_surface', {
        color: pal.ebony, roughness: 0.54, metalness: 0.04
    });
    const matBrass = makeMat('mat_balalaika_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_balalaika_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRibbon = makeMat('mat_balalaika_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPad = makeMat('mat_balalaika_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matPearl = makeMat('mat_balalaika_pearl', 'secondary_trim', {
        color: pal.pearl, roughness: 0.34, metalness: 0.08
    });
    const matCavity = makeMat('mat_balalaika_cavity', 'primary_surface', {
        color: '#17110E', roughness: 0.92, metalness: 0.0
    });
    const matGlow = makeMat('mat_balalaika_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalRosetteMat = makeCanvasDecal('decal_balalaika_rosette', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOut = w * 0.48, rIn = w * 0.28;
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fillStyle = '#3B1C10';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.90, 0, Math.PI * 2);
        ctx.strokeStyle = '#E5B44B';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            const rm = (rOut + rIn) * 0.49;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * rm, cy + Math.sin(ang) * rm, w * 0.042, 0, Math.PI * 2);
            ctx.fillStyle = i % 2 === 0 ? '#D93B3B' : '#F4C95D';
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rIn, 0, Math.PI * 2);
        ctx.fillStyle = '#18100C';
        ctx.fill();
        ctx.strokeStyle = '#F7E7C4';
        ctx.lineWidth = w * 0.025;
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.42 });

    const decalPickguardMat = makeCanvasDecal('decal_balalaika_folk_art', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8B84B';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.quadraticCurveTo(w * 0.22, h * 0.50, w * 0.24, h * 0.84);
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.quadraticCurveTo(w * 0.78, h * 0.50, w * 0.76, h * 0.84);
        ctx.stroke();
        const berries = [[0.5, 0.34, 0.075], [0.38, 0.54, 0.062], [0.62, 0.54, 0.062], [0.5, 0.72, 0.070]];
        for (const [bx, by, br] of berries) {
            ctx.beginPath();
            ctx.arc(w * bx, h * by, w * br, 0, Math.PI * 2);
            ctx.fillStyle = '#D9383A';
            ctx.fill();
            ctx.strokeStyle = '#F7CF63';
            ctx.lineWidth = w * 0.018;
            ctx.stroke();
        }
    }, { size: 256, roughness: 0.34 });

    const decalPlaqueMat = makeCanvasDecal('decal_balalaika_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A1E16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7DF9C';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRIMA BALALAIKA', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px Georgia, serif';
        ctx.fillText('3-STRING FOLK ACOUSTIC', w * 0.5, h * 0.74, w - 56);
    }, { width: 512, height: 160, transparent: false, roughness: 0.30, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.khokhloma_folk;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_balalaika_spruce) matByName.mat_balalaika_spruce.color.set(p.spruce);
        if (matByName.mat_balalaika_darkwood) matByName.mat_balalaika_darkwood.color.set(p.darkWood);
        if (matByName.mat_balalaika_standwood) matByName.mat_balalaika_standwood.color.set(p.standWood);
        if (matByName.mat_balalaika_lacquer) matByName.mat_balalaika_lacquer.color.set(p.lacquer);
        if (matByName.mat_balalaika_ebony) matByName.mat_balalaika_ebony.color.set(p.ebony);
        if (matByName.mat_balalaika_brass) matByName.mat_balalaika_brass.color.set(p.brass);
        if (matByName.mat_balalaika_ribbon) matByName.mat_balalaika_ribbon.color.set(p.ribbon);
        if (matByName.mat_balalaika_pad) matByName.mat_balalaika_pad.color.set(p.pad);
        if (matByName.mat_balalaika_glow) {
            matByName.mat_balalaika_glow.color.set(g);
            setDayEmissive(matByName.mat_balalaika_glow, g, 0.22);
            setNightEmissive(matByName.mat_balalaika_glow, g, 1.55);
        }
    });

    // ---- Instrument Local Group (y=0 bottom rim, +Y neck, +Z soundboard) ----
    const instGroup = makeGroup('balalaika_instrument_root');
    instGroup.position.set(0, L.instBaseY, L.instZ);
    instGroup.rotation.x = L.tiltX;
    animGroup.add(instGroup);

    // 1. Primary Triangular Soundboard (+Z face)
    const sbPts = [[-L.halfW, 0], [L.halfW, 0], [0, L.bodyH]];
    const sbGeo = makeBeveledExtrude(sbPts, L.sbThick, L.sbBevel, {
        axis: 'z', cornerRadius: 0.024 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true
    });
    const soundboard = markNamedPart(makeMesh('balalaika_soundboard', sbGeo, matSpruce));
    instGroup.add(soundboard);

    // 2. Vaulted Stave-Ribbed Back Bowl (-Z)
    const cyTri = L.bodyH * 0.34;
    const triLoop = [];
    const corners = [[-L.halfW * 0.96, -cyTri], [L.halfW * 0.96, -cyTri], [0, L.bodyH * 0.98 - cyTri]];
    for (let e = 0; e < 3; e++) {
        const a = corners[e], b = corners[(e + 1) % 3];
        for (let k = 0; k < 4; k++) {
            const t = k / 4;
            const bow = Math.sin(t * Math.PI) * 0.014 * S;
            const mx = a[0] + (b[0] - a[0]) * t;
            const my = a[1] + (b[1] - a[1]) * t;
            const len = Math.hypot(mx, my) || 1;
            triLoop.push([mx + (mx / len) * bow, my + (my / len) * bow]);
        }
    }
    const bowlGeo = makeLoftSurface(
        [
            [0, cyTri, -L.sbThick * 0.25],
            [0, cyTri + 0.006 * S, -L.bodyD * 0.36],
            [0, cyTri + 0.014 * S, -L.bodyD * 0.72],
            [0, cyTri + 0.022 * S, -L.bodyD]
        ],
        [
            { t: 0.0, profile: triLoop, scaleX: 1.0, scaleY: 1.0 },
            { t: 0.36, profile: triLoop, scaleX: 0.86, scaleY: 0.86 },
            { t: 0.72, profile: triLoop, scaleX: 0.56, scaleY: 0.58 },
            { t: 1.0, profile: triLoop, scaleX: 0.20, scaleY: 0.24 }
        ],
        { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const backBowl = markNamedPart(makeMesh('balalaika_vaulted_back', bowlGeo, matDarkWood));
    instGroup.add(backBowl);

    // Perimeter Purfling Binding Trim around Soundboard
    const rimPts = [
        [-L.halfW * 0.96, 0.008 * S, 0.004 * S],
        [0, 0.005 * S, 0.004 * S],
        [L.halfW * 0.96, 0.008 * S, 0.004 * S],
        [L.halfW * 0.48, L.bodyH * 0.50, 0.004 * S],
        [0, L.bodyH * 0.965, 0.004 * S],
        [-L.halfW * 0.48, L.bodyH * 0.50, 0.004 * S]
    ];
    const binding = makeMesh('balalaika_perimeter_binding', makeTaperedTube(rimPts, 0.0065 * S, 24, 6, {
        closed: true, profile: 'd_trim', normalHint: [0, 0, 1]
    }), matEbony);
    instGroup.add(binding);

    // 5 Vaulted Back Stave Ribs (Back 3/4 Craftsmanship Detail)
    const ribFracs = [-0.72, -0.36, 0, 0.36, 0.72];
    for (let i = 0; i < ribFracs.length; i++) {
        const fx = ribFracs[i];
        const archZ = -L.bodyD * (1.0 - Math.abs(fx) * 0.56);
        const ribCurve = [
            [fx * L.halfW * 0.92, 0.012 * S, -L.sbThick * 0.45],
            [fx * L.halfW * 0.62, L.bodyH * 0.34, archZ],
            [fx * L.halfW * 0.26, L.bodyH * 0.70, archZ * 0.72],
            [0, L.bodyH * 0.94, -0.022 * S]
        ];
        const ribMat = i % 2 === 0 ? matLacquer : matSpruce;
        const rib = makeMesh(`balalaika_stave_rib_${i + 1}`, makeTaperedTube(ribCurve, [0.007 * S, 0.0085 * S, 0.006 * S], 12, 6, {
            profile: 'd_trim', normalHint: [0, 0, -1]
        }), ribMat);
        instGroup.add(rib);
    }

    // 3. Soundhole, Rosette & Pickguard (+Z Face)
    const holeY = L.bodyH * 0.56;
    const holeDiscGeo = makeLatheProfile([[0, 0], [L.rHole, 0], [L.rHole, 0.005 * S], [0, 0.005 * S]], 16);
    const holeCavity = makeMesh('balalaika_soundhole_cavity', holeDiscGeo, matCavity);
    holeCavity.rotation.x = Math.PI * 0.5;
    holeCavity.position.set(0, holeY, L.zFront - 0.002 * S);
    instGroup.add(holeCavity);

    const rosBezelGeo = makeLatheProfile([[0, 0], [L.rHole * 1.68, 0], [L.rHole * 1.62, 0.004 * S], [0, 0.004 * S]], 18);
    const rosBezel = markNamedPart(makeMesh('balalaika_rosette_bezel', rosBezelGeo, matDarkWood));
    rosBezel.rotation.x = Math.PI * 0.5;
    rosBezel.position.set(0, holeY, L.zFront - 0.001 * S);
    instGroup.add(rosBezel);
    mountSurfaceDecal('balalaika_rosette_decal', rosBezel, decalRosetteMat, [L.rHole * 3.1, L.rHole * 3.1], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: rosBezel
    });
    holeDiscGeo.dispose(); rosBezelGeo.dispose();

    const pgPts = [
        [-L.halfW * 0.42, L.bodyH * 0.24],
        [L.halfW * 0.42, L.bodyH * 0.24],
        [L.halfW * 0.22, L.bodyH * 0.46],
        [0, L.bodyH * 0.49],
        [-L.halfW * 0.22, L.bodyH * 0.46]
    ];
    const pickguard = markNamedPart(makeMesh('balalaika_pickguard', makeBeveledExtrude(pgPts, 0.005 * S, 0.002 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }), matLacquer));
    pickguard.position.set(0, 0, L.zFront + 0.002 * S);
    instGroup.add(pickguard);
    mountSurfaceDecal('balalaika_folk_art_decal', pickguard, decalPickguardMat, [L.bodyW * 0.34, L.bodyH * 0.21], {
        face: '+z', surfaceOffset: 0.004 * S, parent: pickguard
    });

    // 4. Floating Bridge, Saddle, Tail Clasp & 3 End-Buttons
    const bridgeY = L.bodyH * 0.155;
    const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.008 * S, 0], [0.008 * S, 0], [0.003 * S, 0.016 * S], [-0.003 * S, 0.016 * S]],
        0.088 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }
    ));
    const bridge = markNamedPart(makeMesh('balalaika_bridge', bridgeGeo, matDarkWood));
    bridge.rotation.x = Math.PI * 0.5;
    bridge.position.set(0, bridgeY, L.zFront - 0.001 * S);
    const saddle = makeMesh('balalaika_bridge_saddle', makeRoundedBox(0.082 * S, 0.0045 * S, 0.005 * S, 0.0015 * S, 1, 2.5), matPearl);
    saddle.position.set(0, bridgeY, L.zFront + 0.0165 * S);
    instGroup.add(bridge, saddle);

    const tailClasp = makeMesh('balalaika_tail_clasp', makeRoundedBox(0.086 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.4), matEbony);
    tailClasp.position.set(0, 0.010 * S, -0.002 * S);
    instGroup.add(tailClasp);

    const pinGeo = makeLatheProfile([[0, 0], [L.rPin * 0.7, 0], [L.rPin * 0.7, 0.008 * S], [L.rPin * 1.25, 0.012 * S], [L.rPin, 0.016 * S], [0, 0.016 * S]], 10);
    const stringXs = [-0.019 * S, 0, 0.019 * S];
    for (let i = 0; i < 3; i++) {
        const pin = makeMesh(`balalaika_end_pin_${i + 1}`, pinGeo, matBrass);
        pin.rotation.x = Math.PI;
        pin.position.set(stringXs[i], 0.004 * S, 0.008 * S);
        instGroup.add(pin);
    }
    pinGeo.dispose();

    // 5. Sculpted Neck Heel, Tapered Neck Shaft, Ebony Fingerboard & 12 Frets
    const neckTopY = L.bodyH + L.neckLen;
    const neckHeel = markNamedPart(makeMesh('balalaika_neck_heel', makeRoundedBox(0.052 * S, 0.068 * S, 0.056 * S, 0.014 * S, 2, 2.4, 0.68), matDarkWood));
    neckHeel.position.set(0, L.bodyH - 0.012 * S, -0.022 * S);
    instGroup.add(neckHeel);

    const neckShaft = markNamedPart(makeMesh('balalaika_neck_shaft', makeLoftSurface(
        [[0, L.bodyH - 0.022 * S, -0.002 * S], [0, neckTopY + 0.008 * S, -0.002 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.024 * S, scaleY: 0.022 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.018 * S, scaleY: 0.016 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [1, 0, 0] }
    ), matDarkWood));
    instGroup.add(neckShaft);

    const fbStartY = L.bodyH * 0.74;
    const fbLen = neckTopY - fbStartY;
    const zFret = L.zFront + 0.009 * S;
    const fingerboard = markNamedPart(makeMesh('balalaika_fingerboard', makeRoundedBox(0.044 * S, fbLen, 0.010 * S, 0.0025 * S, 2, 2.6, 0.72), matEbony));
    fingerboard.position.set(0, fbStartY + fbLen * 0.5, zFret - 0.003 * S);
    instGroup.add(fingerboard);

    const fretCount = 12;
    const inlaySet = new Set([3, 5, 7, 10, 12]);
    const inlayGeo = makeLatheProfile([[0, 0], [0.0032 * S, 0], [0.0032 * S, 0.0025 * S], [0, 0.0025 * S]], 8);
    for (let f = 1; f <= fretCount; f++) {
        const u = f / (fretCount + 1.2);
        const fy = neckTopY - fbLen * Math.pow(u, 0.92);
        const fracFromBot = (fy - fbStartY) / fbLen;
        const fw = (0.042 - 0.011 * fracFromBot) * S;
        const fret = makeMesh(`balalaika_fret_${f}`, makeRoundedBox(fw, 0.0028 * S, 0.0032 * S, 0.001 * S, 1, 2.5), matBrass);
        fret.position.set(0, fy, zFret + 0.002 * S);
        instGroup.add(fret);
        if (inlaySet.has(f)) {
            const dot = makeMesh(`balalaika_inlay_${f}`, inlayGeo, matPearl);
            dot.rotation.x = Math.PI * 0.5;
            dot.position.set(0, fy + 0.011 * S, zFret + 0.001 * S);
            instGroup.add(dot);
        }
    }
    inlayGeo.dispose();

    const nut = makeMesh('balalaika_nut', makeRoundedBox(0.034 * S, 0.0065 * S, 0.008 * S, 0.002 * S, 1, 2.5), matPearl);
    nut.position.set(0, neckTopY + 0.001 * S, zFret + 0.0025 * S);
    instGroup.add(nut);

    // 6. Angled Headstock & Asymmetric 3-String Tuning Pegs (2 Left +X, 1 Right -X)
    const headGroup = makeGroup('balalaika_headstock_group');
    headGroup.position.set(0, neckTopY, 0);
    headGroup.rotation.x = L.headTiltX;
    instGroup.add(headGroup);

    const headPts = [
        [-0.018 * S, -0.008 * S],
        [0.018 * S, -0.008 * S],
        [0.028 * S, L.headLen * 0.78],
        [0.014 * S, L.headLen],
        [-0.014 * S, L.headLen],
        [-0.028 * S, L.headLen * 0.78]
    ];
    const headstock = markNamedPart(makeMesh('balalaika_headstock', makeBeveledExtrude(headPts, 0.017 * S, 0.0035 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }), matDarkWood));
    headstock.position.set(0, 0, 0.004 * S);
    headGroup.add(headstock);

    const headCap = makeMesh('balalaika_headstock_plate', makeRoundedBox(0.032 * S, L.headLen * 0.68, 0.004 * S, 0.002 * S, 1, 2.5), matLacquer);
    headCap.position.set(0, L.headLen * 0.46, 0.015 * S);
    headGroup.add(headCap);

    const pegSpecs = [
        { side: 1, y: L.headLen * 0.30, xPost: 0.011 * S },
        { side: -1, y: L.headLen * 0.54, xPost: -0.011 * S },
        { side: 1, y: L.headLen * 0.76, xPost: 0.004 * S }
    ];
    const postGeo = makeLatheProfile([[0, 0], [L.rPost * 1.35, 0], [L.rPost, 0.005 * S], [L.rPost, 0.019 * S], [L.rPost * 1.2, 0.022 * S], [0, 0.022 * S]], 10);
    const collarGeo = makeLatheProfile([[0, 0], [0.0065 * S, 0], [0.0055 * S, 0.018 * S], [0, 0.018 * S]], 8);
    const postWorldLocalPts = [];

    for (let i = 0; i < 3; i++) {
        const ps = pegSpecs[i];
        const post = makeMesh(`balalaika_string_post_${i + 1}`, postGeo, matBrass);
        post.rotation.x = Math.PI * 0.5;
        post.position.set(ps.xPost, ps.y, 0.010 * S);
        headGroup.add(post);

        const shaft = makeMesh(`balalaika_peg_shaft_${i + 1}`, collarGeo, matBrass);
        shaft.rotation.z = -ps.side * Math.PI * 0.5;
        shaft.position.set(ps.side * 0.020 * S, ps.y, 0.004 * S);
        headGroup.add(shaft);

        const btn = markNamedPart(makeMesh(`balalaika_tuning_key_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, 0.008 * S, 0.004 * S, 2, 2.4)), matPearl));
        btn.position.set(ps.side * 0.044 * S, ps.y, 0.004 * S);
        headGroup.add(btn);

        const cH = Math.cos(L.headTiltX), sH = Math.sin(L.headTiltX);
        const py = ps.y, pz = 0.026 * S;
        postWorldLocalPts.push([
            ps.xPost,
            neckTopY + py * cH - pz * sH,
            py * sH + pz * cH
        ]);
    }
    postGeo.dispose(); collarGeo.dispose();

    // 7. Three Continuous Tensioned Strings (End-Pins -> Bridge -> Nut -> Headstock Posts)
    const nutXs = [-0.010 * S, 0, 0.010 * S];
    const zBridgeTop = L.zFront + 0.0195 * S;
    const zNutTop = zFret + 0.007 * S;
    const postOrder = [1, 2, 0];
    for (let i = 0; i < 3; i++) {
        const pTail = [stringXs[i], 0.012 * S, L.zFront + 0.004 * S];
        const pBridge = [stringXs[i] * 0.92, bridgeY, zBridgeTop];
        const pNut = [nutXs[i], neckTopY, zNutTop];
        const pPost = postWorldLocalPts[postOrder[i]];
        makeStrutBetween(`balalaika_string_tail_${i + 1}`, pTail, pBridge, L.rString, matSteel, { parent: instGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`balalaika_string_neck_${i + 1}`, pBridge, pNut, L.rString, matSteel, { parent: instGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`balalaika_string_head_${i + 1}`, pNut, pPost, L.rString, matSteel, { parent: instGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
    }

    // 8. Optional Silk Folk Ribbon & Tassel (Structure Knob #2)
    if (hasFolkRibbon) {
        const knotY = neckTopY - 0.014 * S;
        const ribCollar = makeMesh('balalaika_ribbon_collar', makeTaperedTube(
            [[-0.019 * S, knotY, 0.004 * S], [0, knotY, -0.022 * S], [0.019 * S, knotY, 0.004 * S]],
            0.0055 * S, 10, 6, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0] }
        ), matRibbon);
        const ribKnot = markNamedPart(makeMesh('balalaika_ribbon_knot', makeRoundedBox(0.022 * S, 0.018 * S, 0.018 * S, 0.007 * S, 2, 2.3), matRibbon));
        ribKnot.position.set(-0.022 * S, knotY, -0.008 * S);
        const tailA = makeMesh('balalaika_ribbon_tail_a', makeTaperedTube(
            [
                [-0.022 * S, knotY, -0.008 * S],
                [-0.052 * S, knotY - 0.055 * S, -0.024 * S],
                [-0.068 * S, knotY - 0.135 * S, -0.036 * S],
                [-0.056 * S, knotY - 0.215 * S, -0.028 * S]
            ],
            [0.006 * S, 0.009 * S, 0.011 * S, 0.008 * S], 14, 6,
            { profile: 'ribbon', aspect: 0.35, widthHint: [1, 0, 0] }
        ), matRibbon);
        const tailB = makeMesh('balalaika_ribbon_tail_b', makeTaperedTube(
            [
                [-0.022 * S, knotY, -0.008 * S],
                [-0.038 * S, knotY - 0.048 * S, -0.034 * S],
                [-0.044 * S, knotY - 0.115 * S, -0.052 * S],
                [-0.036 * S, knotY - 0.170 * S, -0.046 * S]
            ],
            [0.0055 * S, 0.0085 * S, 0.010 * S, 0.0075 * S], 12, 6,
            { profile: 'ribbon', aspect: 0.35, widthHint: [1, 0, 0] }
        ), matRibbon);
        const tasselGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.0055 * S, 0.020 * S], [0.0065 * S, 0.026 * S], [0, 0.026 * S]], 8);
        const tasselA = makeMesh('balalaika_ribbon_tassel_a', tasselGeo, matBrass);
        tasselA.position.set(-0.056 * S, knotY - 0.236 * S, -0.028 * S);
        const tasselB = makeMesh('balalaika_ribbon_tassel_b', tasselGeo, matBrass);
        tasselB.position.set(-0.036 * S, knotY - 0.190 * S, -0.046 * S);
        instGroup.add(ribCollar, ribKnot, tailA, tailB, tasselA, tasselB);
        tasselGeo.dispose();
    }

    // 9. Stage Display Stand OR Compact Velvet Floor Cradle (Structure Knob #1)
    if (hasStageStand) {
        const cT = Math.cos(L.tiltX), sT = Math.sin(L.tiltX);
        const yokeLocalY = L.bodyH + 0.11 * S;
        const yokeLocalZ = -0.026 * S;
        const yokeY = L.instBaseY + yokeLocalY * cT - yokeLocalZ * sT;
        const yokeZ = L.instZ + yokeLocalY * sT + yokeLocalZ * cT;

        const footGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.014 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fx = sgn * L.standSpreadX;
            makeStrutBetween(`stand_front_leg_${tag}`, [fx, 0.010 * S, L.standFrontZ], [sgn * 0.036 * S, yokeY, yokeZ - 0.012 * S], [0.015 * S, 0.012 * S], matStandWood, { parent: animGroup, embed: 0.012 * S });
            const foot = makeMesh(`stand_foot_front_${tag}`, footGeo, matPad);
            foot.position.set(fx, 0, L.standFrontZ);
            animGroup.add(foot);

            // Padded Cradle Arms holding bottom rim of Balalaika
            const uArm = 0.26;
            const armX = fx + (sgn * 0.036 * S - fx) * uArm;
            const armY = 0.010 * S + (yokeY - 0.010 * S) * uArm;
            const armZ = L.standFrontZ + (yokeZ - 0.012 * S - L.standFrontZ) * uArm;
            const cradleArm = markNamedPart(makeMesh(`stand_cradle_arm_${tag}`, makeRoundedBox(0.026 * S, 0.024 * S, 0.145 * S, 0.009 * S, 2, 2.4), matPad));
            cradleArm.position.set(armX, armY - 0.006 * S, armZ - 0.045 * S);
            const cradleLip = makeMesh(`stand_cradle_lip_${tag}`, makeRoundedBox(0.026 * S, 0.036 * S, 0.020 * S, 0.008 * S, 2, 2.4), matPad);
            cradleLip.position.set(armX, armY + 0.012 * S, armZ + 0.022 * S);
            animGroup.add(cradleArm, cradleLip);
        }

        // Rear Hinged A-Frame Support Leg & Brass Knuckle
        makeStrutBetween('stand_rear_leg', [0, 0.010 * S, L.standRearZ], [0, yokeY, yokeZ - 0.022 * S], [0.015 * S, 0.012 * S], matStandWood, { parent: animGroup, embed: 0.012 * S });
        const rearFoot = makeMesh('stand_foot_rear', footGeo, matPad);
        rearFoot.position.set(0, 0, L.standRearZ);
        const yokeHub = markNamedPart(makeMesh('stand_neck_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.048 * S, 0.010 * S, 2, 2.4)), matBrass));
        yokeHub.position.set(0, yokeY, yokeZ - 0.016 * S);
        const yokePad = makeMesh('stand_neck_yoke_pad', makeRoundedBox(0.056 * S, 0.030 * S, 0.026 * S, 0.008 * S, 2, 2.4), matPad);
        yokePad.position.set(0, yokeY, yokeZ + 0.008 * S);
        animGroup.add(rearFoot, yokeHub, yokePad);
        footGeo.dispose();

        // Front Stretcher, Brass Stage Nameplate & Night Footlight Bar
        const stretcherY = 0.052 * S;
        const stretcherZ = L.standFrontZ - 0.016 * S;
        const stretcher = markNamedPart(makeMesh('stand_front_stretcher', makeRoundedBox(L.standSpreadX * 1.92, 0.042 * S, 0.032 * S, 0.008 * S, 2, L.smooth), matStandWood));
        stretcher.position.set(0, stretcherY, stretcherZ);
        animGroup.add(stretcher);

        makeStrutBetween('stand_rear_brace', [0, stretcherY, stretcherZ], [0, 0.14 * S, L.standRearZ * 0.72], 0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

        const plaqueFrame = markNamedPart(makeMesh('stand_stage_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.048 * S, 0.012 * S, 0.004 * S, 2, 2.5)), matBrass));
        mountOnBounds(plaqueFrame, stretcher, '+z', 0.003 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('stand_stage_plaque_decal', plaqueFrame, decalPlaqueMat, [0.150 * S, 0.038 * S], {
            face: '+z', surfaceOffset: 0.0035 * S, parent: plaqueFrame
        });

        const lightHousing = makeMesh('stand_footlight_housing', makeRoundedBox(0.14 * S, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.4), matEbony);
        lightHousing.position.set(0, stretcherY + 0.026 * S, stretcherZ - 0.002 * S);
        const lightLens = markNamedPart(makeMesh('stand_footlight_led', makeRoundedBox(0.115 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.4), matGlow, false));
        lightLens.position.set(0, stretcherY + 0.034 * S, stretcherZ - 0.002 * S);
        animGroup.add(lightHousing, lightLens);
    } else {
        // Compact Velvet Floor Display Cradle (Ground-contact solid base at y=0)
        const basePlinth = markNamedPart(makeMesh('balalaika_compact_plinth', makeRoundedBox(L.bodyW * 0.92, 0.056 * S, 0.19 * S, 0.014 * S, 2, L.smooth), matStandWood));
        basePlinth.position.set(0, 0.028 * S, -0.025 * S);
        const velvetBed = makeMesh('balalaika_compact_velvet', makeRoundedBox(L.bodyW * 0.80, 0.016 * S, 0.14 * S, 0.006 * S, 2, 2.4), matPad);
        velvetBed.position.set(0, 0.054 * S, -0.020 * S);
        const rearChock = makeMesh('balalaika_compact_rear_support', makeRoundedBox(0.11 * S, 0.095 * S, 0.048 * S, 0.012 * S, 2, 2.4), matStandWood);
        rearChock.position.set(0, 0.088 * S, -0.092 * S);
        const trimStrip = makeMesh('balalaika_compact_brass_trim', makeRoundedBox(L.bodyW * 0.56, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        trimStrip.position.set(0, 0.028 * S, 0.072 * S);
        const ledDot = makeMesh('balalaika_compact_accent_led', makeRoundedBox(0.055 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false);
        ledDot.position.set(0, 0.056 * S, 0.052 * S);
        animGroup.add(basePlinth, velvetBed, rearChock, trimStrip, ledDot);
    }

    // ---- Sockets & Colliders ----
    addSocket('slot_1', animGroup, [0, hasStageStand ? 0.074 * S : 0.062 * S, hasStageStand ? L.standFrontZ - 0.016 * S : 0.040 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, L.instBaseY + L.bodyH + L.neckLen + L.headLen, -0.10 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_balalaika_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}
// Asset: giant_steel_paperclip | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Monumental brushed-steel Gem paperclip sculpture on an architectural studio plinth.
// Knobs: colorway, accentColor, wireGauge, hasPinnedNote, hasOrbitRing, nightMode, scale.

export const meta = {
    id: 'giant_steel_paperclip',
    name: 'Giant Steel Paperclip Sculpture',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.72,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['web3d_showcase', 'sculpture', 'industrial_art'],
    sceneTags: ['paperclip', 'steel', 'sculpture', 'giant', 'industrial', 'abstract', 'hero', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'brushed_steel',
            options: ['brushed_steel', 'chrome_cobalt', 'brass_studio']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wireGauge: { type: 'number', group: 'proportion', default: 0.044, min: 0.034, max: 0.058, step: 0.004 },
        hasPinnedNote: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Brushed Steel Hero',
            values: { colorway: 'brushed_steel', accentColor: '', wireGauge: 0.044, hasPinnedNote: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Slim Clip',
            values: { colorway: 'chrome_cobalt', accentColor: '', wireGauge: 0.034, hasPinnedNote: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Brass Monument',
            values: { colorway: 'brass_studio', accentColor: '', wireGauge: 0.058, hasPinnedNote: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Gallery Uplight',
            values: { colorway: 'brushed_steel', accentColor: '#00E5FF', wireGauge: 0.048, hasPinnedNote: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Brass Wireframe',
            values: { colorway: 'brass_studio', accentColor: '#FF9E2C', wireGauge: 0.050, hasPinnedNote: false, hasOrbitRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'giant_brass_binder_clip',
        'monumental_steel_pushpin',
        'giant_rubber_eraser_monolith',
        'giant_fountain_pen_nib'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_steel', 'chrome_cobalt', 'brass_studio'], 'brushed_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wireGauge = clamp(options.wireGauge, 0.034, 0.058, 0.044);
    const hasPinnedNote = options.hasPinnedNote !== undefined ? Boolean(options.hasPinnedNote) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wireGauge, hasPinnedNote, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        brushed_steel: {
            steel: '#C4D0DC',
            accentMetal: '#3A414A',
            plinth: '#262B34',
            note: '#FFF6E5',
            tab: '#2F6FD6',
            glow: '#00E5FF'
        },
        chrome_cobalt: {
            steel: '#DCE6F2',
            accentMetal: '#2F6FD6',
            plinth: '#1E2430',
            note: '#F2F7FC',
            tab: '#C93B4B',
            glow: '#00E5FF'
        },
        brass_studio: {
            steel: '#D4A24C',
            accentMetal: '#3E332B',
            plinth: '#2A231E',
            note: '#FAF0DC',
            tab: '#3B8C5A',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const rWire = wireGauge * S;
    const plinthLowerH = 0.12 * S;
    const plinthUpperH = 0.06 * S;
    const plinthTopY = plinthLowerH + plinthUpperH;
    const clipH = 1.18 * S;
    const xOuterL = -0.24 * S;
    const xInnerL = -0.09 * S;
    const xInnerR = 0.09 * S;
    const xOuterR = 0.24 * S;
    const rBotInner = (xInnerR - xInnerL) * 0.5;
    const rBotOuter = (xOuterR - xOuterL) * 0.5;
    const cxTop = (xInnerR + xOuterL) * 0.5;
    const rTopBend = (xInnerR - xOuterL) * 0.5;
    const yClipBase = plinthTopY + 0.095 * S;
    const yBotOuter = yClipBase + rBotOuter;
    const yBotInner = yClipBase + clipH * 0.26;
    const yTopBend = yClipBase + clipH - rTopBend;
    const yInnerStart = yClipBase + clipH * 0.64;
    const yOuterEnd = yClipBase + clipH * 0.78;
    const clipTopY = yTopBend + rTopBend + rWire;
    const clipMidY = yClipBase + clipH * 0.52;

    const L = strictLayout({
        S,
        rWire,
        zLayer: rWire * 1.32,
        plinthW: 0.78 * S,
        plinthD: 0.58 * S,
        plinthLowerH,
        plinthUpperH,
        plinthTopY,
        clipH,
        xOuterL,
        xInnerL,
        xInnerR,
        xOuterR,
        rBotInner,
        rBotOuter,
        cxTop,
        rTopBend,
        yClipBase,
        yBotOuter,
        yBotInner,
        yTopBend,
        yInnerStart,
        yOuterEnd,
        clipTopY,
        clipMidY,
        rOrbit: 0.46 * S,
        hasPinnedNote,
        hasOrbitRing
    });

    const matSteel = makeMat('mat_clip_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        hdrClearcoat: 0.25,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matAccentMetal = makeMat('mat_clip_accent', 'secondary_trim', {
        color: pal.accentMetal,
        roughness: 0.30,
        metalness: 0.52,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matPlinth = makeMat('mat_clip_plinth', 'primary_surface', {
        color: pal.plinth,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matNote = makeMat('mat_clip_note', 'cloth_accent', {
        color: pal.note,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'cloth'
    });
    const matTab = makeMat('mat_clip_tab', 'secondary_trim', {
        color: pal.tab,
        roughness: 0.42,
        metalness: 0.14
    });
    const matGlow = makeMat('mat_clip_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clip_steel) matByName.mat_clip_steel.color.set(p.steel);
        if (matByName.mat_clip_accent) matByName.mat_clip_accent.color.set(p.accentMetal);
        if (matByName.mat_clip_plinth) matByName.mat_clip_plinth.color.set(p.plinth);
        if (matByName.mat_clip_note) matByName.mat_clip_note.color.set(p.note);
        if (matByName.mat_clip_tab) matByName.mat_clip_tab.color.set(p.tab);
        if (matByName.mat_clip_glow) {
            matByName.mat_clip_glow.color.set(g);
            setDayEmissive(matByName.mat_clip_glow, g, 0.30);
            setNightEmissive(matByName.mat_clip_glow, g, 1.45);
        }
    });

    // 1. Stepped Architectural Studio Plinth
    const plinthLower = markNamedPart(makeMesh(
        'plinth_lower_deck',
        makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthLower.position.set(0, L.plinthLowerH * 0.5 + 0.014 * S, 0);
    animGroup.add(plinthLower);

    const plinthGlowBand = makeMesh(
        'plinth_glow_channel',
        makeRoundedBox(L.plinthW - 0.055 * S, 0.016 * S, L.plinthD - 0.055 * S, 0.006 * S, 2, 2.4),
        matGlow,
        false
    );
    plinthGlowBand.position.set(0, L.plinthLowerH + 0.018 * S, 0);
    animGroup.add(plinthGlowBand);

    const plinthUpper = markNamedPart(makeMesh(
        'plinth_upper_tier',
        makeRoundedBox(L.plinthW - 0.08 * S, L.plinthUpperH, L.plinthD - 0.08 * S, 0.020 * S, 3, roleProfile.smoothness),
        matAccentMetal
    ));
    plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 + 0.020 * S, 0);
    animGroup.add(plinthUpper);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.020 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matAccentMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);

            const bolt = makeMesh(`plinth_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.plinthW * 0.37), L.plinthTopY + 0.024 * S, sz * (L.plinthD * 0.33));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const rearVent = makeMesh(
        'plinth_rear_vent',
        makeRecessedPanel(0.36 * S, 0.072 * S, 0.028 * S, 0.020 * S, 0.016 * S, 0.005 * S),
        matAccentMetal
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.plinthLowerH * 0.5 + 0.014 * S, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearVent);

    // 2. Front Spec Plaque (Zero Burial / Zero Floating via mountOnBounds + mountSurfaceDecal)
    const plaqueBezel = markNamedPart(makeMesh(
        'plaque_bezel',
        makeRoundedBox(0.34 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, 2.5),
        matAccentMetal
    ));
    mountOnBounds(plaqueBezel, plinthLower, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_clip_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('GEM PAPERCLIP // 316L', 28, 66, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 22px monospace';
        ctx2d.fillText('SERIES 01 · INDUSTRIAL EDITION', 28, 114, w - 56);
    }, {
        width: 512,
        height: 144,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.070 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 3. Heavy Machined Saddle Cradle & Bolted Clamp Anchoring the Paperclip Base
    const saddleZ = -L.zLayer;
    const saddlePedestal = markNamedPart(makeMesh(
        'saddle_pedestal',
        makeRoundedBox(0.24 * S, 0.125 * S, 0.14 * S, 0.016 * S, 2, 2.4),
        matAccentMetal
    ));
    saddlePedestal.position.set(0, L.plinthTopY + 0.068 * S, saddleZ);
    animGroup.add(saddlePedestal);

    const clampGeo = makeRoundedBox(0.20 * S, 0.088 * S, 0.030 * S, 0.010 * S, 2, 2.4);
    const clampF = makeMesh('saddle_clamp_f', clampGeo, matSteel);
    clampF.position.set(0, L.yClipBase + 0.006 * S, saddleZ + L.rWire + 0.010 * S);
    const clampB = makeMesh('saddle_clamp_b', clampGeo, matSteel);
    clampB.position.set(0, L.yClipBase + 0.006 * S, saddleZ - L.rWire - 0.010 * S);
    animGroup.add(clampF, clampB);
    clampGeo.dispose();

    const clampBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, (L.rWire * 2 + 0.064 * S), 6);
    clampBoltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const cBolt = makeMesh(`saddle_bolt_${sx > 0 ? 'l' : 'r'}`, clampBoltGeo, matAccentMetal);
        cBolt.position.set(sx * 0.072 * S, L.yClipBase + 0.006 * S, saddleZ);
        animGroup.add(cBolt);

        makeStrutBetween(
            `saddle_gusset_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.105 * S, L.yClipBase - 0.012 * S, saddleZ],
            [sx * 0.24 * S, L.plinthTopY + 0.022 * S, saddleZ],
            [0.018 * S, 0.022 * S],
            matAccentMetal,
            { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
    }
    clampBoltGeo.dispose();

    // 4. Hero Giant Steel Paperclip Continuous 3-Bend Gem Curve
    const clipPts = [];
    const seg1 = 4;
    for (let i = 0; i <= seg1; i++) {
        const t = i / seg1;
        clipPts.push([L.xInnerL, L.yInnerStart + (L.yBotInner - L.yInnerStart) * t, L.zLayer]);
    }
    const seg2 = 12;
    for (let i = 1; i <= seg2; i++) {
        const ang = Math.PI + (i / seg2) * Math.PI;
        clipPts.push([Math.cos(ang) * L.rBotInner, L.yBotInner + Math.sin(ang) * L.rBotInner, L.zLayer]);
    }
    const seg3 = 6;
    for (let i = 1; i <= seg3; i++) {
        const t = i / seg3;
        clipPts.push([L.xInnerR, L.yBotInner + (L.yTopBend - L.yBotInner) * t, L.zLayer]);
    }
    const seg4 = 16;
    for (let i = 1; i <= seg4; i++) {
        const ang = (i / seg4) * Math.PI;
        clipPts.push([
            L.cxTop + Math.cos(ang) * L.rTopBend,
            L.yTopBend + Math.sin(ang) * L.rTopBend,
            L.zLayer * Math.cos(ang)
        ]);
    }
    const seg5 = 8;
    for (let i = 1; i <= seg5; i++) {
        const t = i / seg5;
        clipPts.push([L.xOuterL, L.yTopBend + (L.yBotOuter - L.yTopBend) * t, -L.zLayer]);
    }
    const seg6 = 16;
    for (let i = 1; i <= seg6; i++) {
        const ang = Math.PI + (i / seg6) * Math.PI;
        clipPts.push([Math.cos(ang) * L.rBotOuter, L.yBotOuter + Math.sin(ang) * L.rBotOuter, -L.zLayer]);
    }
    const seg7 = 6;
    for (let i = 1; i <= seg7; i++) {
        const t = i / seg7;
        clipPts.push([L.xOuterR, L.yBotOuter + (L.yOuterEnd - L.yBotOuter) * t, -L.zLayer]);
    }

    const wireGeo = makeTaperedTube(clipPts, L.rWire, lodSeg(108, 64), lodSeg(14, 10), {
        profile: 'round',
        capEnds: true,
        normalHint: [0, 0, 1]
    });
    const paperclipMain = markNamedPart(makeMesh('paperclip_wire_main', wireGeo, matSteel));
    animGroup.add(paperclipMain);

    // Watertight Machined End-Caps on Both Wire Tips
    const endCapGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rWire * 1.14, -0.018 * S],
        [L.rWire * 1.16, 0.008 * S],
        [L.rWire * 0.92, 0.024 * S],
        [0, 0.028 * S]
    ], lodSeg(14, 10));
    const endCapInner = markNamedPart(makeMesh('paperclip_endcap_inner', endCapGeo, matAccentMetal));
    endCapInner.position.set(L.xInnerL, L.yInnerStart, L.zLayer);
    const endCapOuter = markNamedPart(makeMesh('paperclip_endcap_outer', endCapGeo, matAccentMetal));
    endCapOuter.position.set(L.xOuterR, L.yOuterEnd, -L.zLayer);
    animGroup.add(endCapInner, endCapOuter);
    endCapGeo.dispose();

    // Chunky Machined Collar Sleeves on Straight Legs & Crown Arch
    const collarGeo = makeLatheProfile([
        [0, -0.026 * S],
        [L.rWire * 1.24, -0.026 * S],
        [L.rWire * 1.28, -0.014 * S],
        [L.rWire * 1.28, 0.014 * S],
        [L.rWire * 1.24, 0.026 * S],
        [0, 0.026 * S]
    ], lodSeg(14, 10));
    const collarL = makeMesh('paperclip_collar_l', collarGeo, matAccentMetal);
    collarL.position.set(L.xOuterL, L.clipMidY - 0.06 * S, -L.zLayer);
    const collarR = makeMesh('paperclip_collar_r', collarGeo, matAccentMetal);
    collarR.position.set(L.xOuterR, L.clipMidY - 0.14 * S, -L.zLayer);
    const crownBand = makeMesh('paperclip_crown_band', collarGeo, matAccentMetal);
    crownBand.rotation.z = Math.PI * 0.5;
    crownBand.position.set(L.cxTop, L.yTopBend + L.rTopBend, 0);
    animGroup.add(collarL, collarR, crownBand);
    collarGeo.dispose();

    // Standard Energy Core Pivot Inside Upper Open Arch
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.cxTop, L.yTopBend + 0.02 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
    }));
    const coreGem = makeMesh('paperclip_core_prism', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    // 5. Optional Structure: Giant Sculpted Blueprint / Vellum Memo Card Pinched Between Loops
    if (hasPinnedNote) {
        const noteW = 0.50 * S;
        const noteH = 0.56 * S;
        const noteD = 0.016 * S;
        const noteMesh = markNamedPart(makeMesh(
            'pinned_note_sheet',
            makeRoundedBox(noteW, noteH, noteD, 0.010 * S, 2, 2.4),
            matNote
        ));
        noteMesh.position.set(0.03 * S, L.yClipBase + L.clipH * 0.44, 0);
        noteMesh.rotation.z = -0.055;
        animGroup.add(noteMesh);

        const tabMesh = makeMesh(
            'pinned_note_corner_tab',
            makeRoundedBox(0.14 * S, 0.055 * S, 0.024 * S, 0.008 * S, 2, 2.4),
            matTab
        );
        tabMesh.position.set(noteW * 0.28, noteH * 0.5 + 0.012 * S, 0);
        noteMesh.add(tabMesh);

        const matNoteFront = makeCanvasDecal('mat_clip_note_front', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.note;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#C8BFA8';
            ctx2d.lineWidth = 3;
            for (let y = 128; y < h - 48; y += 46) {
                ctx2d.beginPath();
                ctx2d.moveTo(44, y);
                ctx2d.lineTo(w - 44, y);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = pal.tab;
            ctx2d.fillRect(44, 44, w - 88, 14);
            ctx2d.fillStyle = '#222832';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('SPEC SHEET #01', 44, 102, w - 88);
            ctx2d.fillStyle = '#4B5563';
            ctx2d.font = '600 22px monospace';
            ctx2d.fillText('ALLOY: 316L STAINLESS', 44, 162, w - 88);
            ctx2d.fillText('BEND RAD: 240 MM', 44, 208, w - 88);
            ctx2d.fillText('FINISH: SATIN BRUSH', 44, 254, w - 88);
        }, { width: 512, height: 512, transparent: false });

        mountSurfaceDecal('pinned_note_decal_front', noteMesh, matNoteFront, [noteW * 0.88, noteH * 0.88], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: noteMesh
        });

        const matNoteBack = makeCanvasDecal('mat_clip_note_back', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.note;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D0C8B4';
            ctx2d.lineWidth = 2;
            for (let x = 64; x < w; x += 64) {
                ctx2d.beginPath();
                ctx2d.moveTo(x, 40);
                ctx2d.lineTo(x, h - 40);
                ctx2d.stroke();
            }
            for (let y = 64; y < h; y += 64) {
                ctx2d.beginPath();
                ctx2d.moveTo(40, y);
                ctx2d.lineTo(w - 40, y);
                ctx2d.stroke();
            }
            ctx2d.strokeStyle = pal.tab;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(110, 190, w - 220, 120);
            ctx2d.fillStyle = pal.tab;
            ctx2d.font = 'bold 36px monospace';
            ctx2d.fillText('APPROVED', 162, 264, w - 260);
        }, { width: 512, height: 512, transparent: false });

        mountSurfaceDecal('pinned_note_decal_back', noteMesh, matNoteBack, [noteW * 0.88, noteH * 0.88], {
            face: '-z',
            surfaceOffset: 0.0045 * S,
            parent: noteMesh
        });
    }

    // 6. Optional Structure: Sculptural Orbiting Datum Ring
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.clipMidY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 8, lodSeg(32, 20));
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matAccentMetal);
        ringMesh.rotation.set(0.52, 0, 0.24);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
        for (const sx of [-1, 1]) {
            const datum = makeMesh(`showcase_orbit_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            datum.position.set(sx * L.rOrbit, 0, 0);
            datum.userData.allowFloat = true;
            ringMesh.add(datum);
        }
        nodeGeo.dispose();
    }

    // 7. Standard Showcase Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.clipTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([plinthLower, plinthUpper], { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([paperclipMain, saddlePedestal], { name: 'col_paperclip_body', type: 'box', parentNode: animGroup, layer: 'prop' });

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
// Asset: oval_ruby_brooch | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted royal oval ruby brooch on a velvet-lined walnut & brass jeweler's display plinth
// Features faceted dual-layer ruby core, scalloped filigree frame, seed pearl halo & articulated back pin clasp

export const meta = {
    id: 'oval_ruby_brooch',
    name: 'Oval Ruby Brooch',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_relic'],
    sceneTags: ['brooch', 'ruby', 'jewelry', 'gem', 'loot', 'pickup', 'treasure', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        metalFinish: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'antique_silver', 'rose_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ovalRatio: { type: 'number', group: 'proportion', default: 1.32, min: 1.12, max: 1.50, step: 0.06 },
        pearlCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 2 },
        hasPendantDrop: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Gold Ruby',
            values: { metalFinish: 'royal_gold', accentColor: '', ovalRatio: 1.32, pearlCount: 12, hasPendantDrop: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Silver Cloak Pin',
            values: { metalFinish: 'antique_silver', accentColor: '', ovalRatio: 1.12, pearlCount: 8, hasPendantDrop: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Imperial Crown Brooch',
            values: { metalFinish: 'royal_gold', accentColor: '', ovalRatio: 1.48, pearlCount: 16, hasPendantDrop: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Arcane Ember Relic',
            values: { metalFinish: 'rose_brass', accentColor: '#FF2A5F', ovalRatio: 1.36, pearlCount: 14, hasPendantDrop: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Minimalist Silver Oval',
            values: { metalFinish: 'antique_silver', accentColor: '#C81D4E', ovalRatio: 1.20, pearlCount: 10, hasPendantDrop: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'royal_velvet_crown', 'ornate_pocket_locket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const metalFinish = pick(options.metalFinish, ['royal_gold', 'antique_silver', 'rose_brass'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ovalRatio = clamp(options.ovalRatio, 1.12, 1.50, 1.32);
    const pearlCount = clampInt(options.pearlCount, 8, 16, 12);
    const hasPendantDrop = options.hasPendantDrop !== undefined ? Boolean(options.hasPendantDrop) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ metalFinish, accentColor, ovalRatio, pearlCount, hasPendantDrop, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: metalFinish === 'royal_gold' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        royal_gold: { metal: '#D4A24C', metalTrim: '#E7BE6A', ruby: '#D91E48', rubyCore: '#FF3B6B', velvet: '#4A1E3A', wood: '#5C3A21', pearl: '#FFF4E4' },
        antique_silver: { metal: '#B8C4D0', metalTrim: '#D6E0EA', ruby: '#C4163D', rubyCore: '#FF3864', velvet: '#242B4A', wood: '#4A3628', pearl: '#F5F7FA' },
        rose_brass: { metal: '#C9896B', metalTrim: '#DFA384', ruby: '#E02454', rubyCore: '#FF4574', velvet: '#3F1D2E', wood: '#5A3522', pearl: '#FFF0E6' }
    };
    const pal = PALETTES[metalFinish] || PALETTES.royal_gold;
    const rubyHex = resolveHex(accentColor, pal.ruby);
    const coreHex = resolveHex(accentColor, pal.rubyCore);

    const plinthH = 0.040 * S;
    const velvetTopY = 0.058 * S;
    const frameRx = 0.118 * S;
    const frameRy = frameRx * ovalRatio;
    const broochCY = velvetTopY + frameRy + (hasPendantDrop ? 0.064 * S : 0.016 * S);

    const L = strictLayout({
        S,
        ovalRatio,
        pearlCount,
        hasPendantDrop,
        plinthH,
        rPlinth: 0.138 * S,
        velvetTopY,
        frameRx,
        frameRy,
        frameD: 0.028 * S,
        broochCY,
        broochZ: 0.008 * S,
        backZ: 0.008 * S - 0.018 * S,
        rGemX: frameRx * 0.60,
        rGemY: frameRy * 0.60,
        gemDepth: 0.046 * S,
        rPearl: 0.0125 * S,
        rPin: 0.0042 * S
    });

    const matMetal = makeMat('mat_brooch_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_brooch_trim', 'secondary_trim', {
        color: pal.metalTrim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubyGlass = makeMat('mat_ruby_outer', 'glass_clear', {
        color: rubyHex, roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.72, side: THREE.FrontSide, depthWrite: false
    });
    const matRubyCore = makeMat('mat_ruby_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matPearl = makeMat('mat_seed_pearl', 'primary_surface', {
        color: pal.pearl, roughness: 0.36, metalness: 0.08, aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });

    const hallmarkMat = makeCanvasDecal('mat_brooch_hallmark', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#3B2B14';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2CF7E';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7DC94';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.42, cy + r * 0.10);
        ctx.lineTo(cx - r * 0.34, cy - r * 0.26);
        ctx.lineTo(cx - r * 0.14, cy - r * 0.06);
        ctx.lineTo(cx, cy - r * 0.38);
        ctx.lineTo(cx + r * 0.14, cy - r * 0.06);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.26);
        ctx.lineTo(cx + r * 0.42, cy + r * 0.10);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.16)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('999', cx, cy + r * 0.38, r * 1.1);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.metalFinish] || PALETTES.royal_gold;
        const rColor = rHex(applied.accentColor, p.ruby);
        const cColor = rHex(applied.accentColor, p.rubyCore);
        if (matByName.mat_brooch_metal) matByName.mat_brooch_metal.color.set(p.metal);
        if (matByName.mat_brooch_trim) matByName.mat_brooch_trim.color.set(p.metalTrim);
        if (matByName.mat_seed_pearl) matByName.mat_seed_pearl.color.set(p.pearl);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_ruby_outer) matByName.mat_ruby_outer.color.set(rColor);
        if (matByName.mat_ruby_core) {
            matByName.mat_ruby_core.color.set(cColor);
            setDayEmissive(matByName.mat_ruby_core, cColor, 0.22);
            setNightEmissive(matByName.mat_ruby_core, cColor, 1.45);
        }
    });

    // 1. Jeweler's Display Plinth & Velvet Cushion
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.98, L.plinthH * 0.38],
        [L.rPlinth * 0.88, L.plinthH * 0.65],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ], 20, [1.14, 1.0, 0.82]));
    animGroup.add(markNamedPart(makeMesh('brooch_plinth_wood', plinthGeo, matWood)));
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH * 0.92],
        [L.rPlinth * 0.80, L.plinthH * 0.92],
        [L.rPlinth * 0.82, L.plinthH + 0.008 * S],
        [L.rPlinth * 0.72, L.plinthH + 0.008 * S],
        [0, L.plinthH + 0.002 * S]
    ], 20, [1.12, 1.0, 0.80]));
    animGroup.add(makeMesh('brooch_plinth_rim', plinthRimGeo, matMetal));
    plinthRimGeo.dispose();

    const velvetGeo = makeSmoothBlob(L.rPlinth * 0.68, {
        wSeg: 14, hSeg: 10, amp: 0.015, freq: 2.0,
        scaleX: 1.12, scaleY: 0.24, scaleZ: 0.78, seed: 17
    });
    const velvetMesh = markNamedPart(makeMesh('brooch_velvet_cushion', velvetGeo, matVelvet));
    velvetMesh.position.set(0, L.plinthH + 0.006 * S, 0);
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    // 2. Twin Brass Support Cradles & Rear Easel Strut (Zero-Floating Anchor)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const ang = -Math.PI * 0.5 + sgn * 0.58;
        const rimX = Math.cos(ang) * (L.frameRx * 0.92);
        const rimY = L.broochCY + Math.sin(ang) * (L.frameRy * 0.92);
        const cradlePts = [
            [sgn * L.rPlinth * 0.42, L.plinthH * 0.55, -0.010 * S],
            [sgn * L.rPlinth * 0.52, L.velvetTopY + 0.018 * S, L.broochZ - 0.008 * S],
            [rimX, rimY - 0.004 * S, L.broochZ - 0.006 * S],
            [rimX * 0.94, rimY + 0.008 * S, L.broochZ + 0.004 * S]
        ];
        const cradleGeo = makeTaperedTube(cradlePts, [0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S], 10, 6);
        animGroup.add(makeMesh(`brooch_cradle_arm_${idx === 0 ? 'r' : 'l'}`, cradleGeo, matMetal));
        cradleGeo.dispose();
    }

    const easelPts = [
        [0, L.plinthH * 0.55, -L.rPlinth * 0.54],
        [0, L.velvetTopY + (L.broochCY - L.velvetTopY) * 0.42, -L.rPlinth * 0.34],
        [0, L.broochCY - L.frameRy * 0.18, L.backZ + 0.006 * S]
    ];
    const easelGeo = makeTaperedTube(easelPts, [0.010 * S, 0.008 * S, 0.007 * S], 8, 6);
    animGroup.add(makeMesh('brooch_rear_easel', easelGeo, matMetal));
    easelGeo.dispose();

    // 3. Outer Scalloped Oval Filigree Frame & Recessed Gallery Collet
    const outerPts = [];
    const holePts = [];
    const segFrame = 32;
    for (let i = 0; i < segFrame; i++) {
        const a = (i / segFrame) * Math.PI * 2;
        const scallop = 1.0 + 0.055 * Math.cos(a * L.pearlCount);
        outerPts.push([Math.cos(a) * L.frameRx * scallop, Math.sin(a) * L.frameRy * scallop]);
        holePts.push([Math.cos(a) * L.rGemX * 0.96, Math.sin(a) * L.rGemY * 0.96]);
    }
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.frameD, 0.006 * S, {
        bevelSegments: 2, cornerRadius: 0.003 * S, holes: [holePts]
    }));
    const frameMesh = markNamedPart(makeMesh('brooch_outer_frame', frameGeo, matMetal));
    frameMesh.position.set(0, L.broochCY, L.broochZ);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const innerBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGemX * 0.88, -0.012 * S],
        [L.rGemX * 1.14, -0.012 * S],
        [L.rGemX * 1.16, 0.014 * S],
        [L.rGemX * 1.04, 0.022 * S],
        [L.rGemX * 0.90, 0.016 * S],
        [L.rGemX * 0.88, -0.012 * S]
    ], 22, [1.0, 1.0, L.ovalRatio]));
    const innerBezel = markNamedPart(makeMesh('brooch_inner_bezel', innerBezelGeo, matTrim));
    innerBezel.position.set(0, L.broochCY, L.broochZ + 0.004 * S);
    innerBezel.rotation.x = Math.PI * 0.5;
    animGroup.add(innerBezel);
    innerBezelGeo.dispose();

    // 4. Engraved Solid Backplate + Circular Hallmark Decal (Back-3/4 Polish)
    const backPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        backPts.push([Math.cos(a) * L.frameRx * 0.86, Math.sin(a) * L.frameRy * 0.86]);
    }
    const backplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backPts, 0.010 * S, 0.003 * S, { bevelSegments: 1 }));
    const backplateMesh = markNamedPart(makeMesh('brooch_backplate', backplateGeo, matMetal));
    backplateMesh.position.set(0, L.broochCY, L.backZ);
    animGroup.add(backplateMesh);
    backplateGeo.dispose();

    const hallmarkSize = Math.min(L.frameRx, L.frameRy) * 0.62;
    mountSurfaceDecal('brooch_hallmark_decal', backplateMesh, hallmarkMat, [hallmarkSize, hallmarkSize], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -L.frameRy * 0.22], parent: animGroup
    });

    // 5. Dual-Layer Faceted Oval Ruby Centerpiece (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.broochCY, L.broochZ + 0.010 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    });

    const coreRawGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rGemX * 0.58, -0.002 * S],
        [L.rGemX * 0.74, 0.010 * S],
        [L.rGemX * 0.46, 0.022 * S],
        [0, 0.024 * S]
    ], 10, [1.0, 1.0, L.ovalRatio]);
    const coreFacetedGeo = makeFaceted(coreRawGeo);
    const coreMesh = markNamedPart(makeMesh('brooch_ruby_core', coreFacetedGeo, matRubyCore, false));
    coreMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(coreMesh);
    coreFacetedGeo.dispose();

    const rubyRawGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rGemX * 0.66, -0.006 * S],
        [L.rGemX * 0.98, 0.010 * S],
        [L.rGemX * 0.88, 0.026 * S],
        [L.rGemX * 0.56, L.gemDepth * 0.86],
        [0, L.gemDepth * 0.88]
    ], 12, [1.0, 1.0, L.ovalRatio]);
    const rubyFacetedGeo = bakeConvexEdgeHighlight(makeFaceted(rubyRawGeo), 0.16, 0.24);
    const rubyMesh = markNamedPart(makeMesh('brooch_ruby_gem', rubyFacetedGeo, matRubyGlass, false));
    rubyMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(rubyMesh);
    rubyFacetedGeo.dispose();

    // 6. Eight Sculpted Eagle-Claw Ruby Prongs
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const c = Math.cos(a);
        const s = Math.sin(a);
        const prongPts = [
            [c * L.rGemX * 1.08, L.broochCY + s * L.rGemY * 1.08, L.broochZ + 0.004 * S],
            [c * L.rGemX * 1.05, L.broochCY + s * L.rGemY * 1.05, L.broochZ + 0.028 * S],
            [c * L.rGemX * 0.88, L.broochCY + s * L.rGemY * 0.88, L.broochZ + L.gemDepth * 0.78],
            [c * L.rGemX * 0.76, L.broochCY + s * L.rGemY * 0.76, L.broochZ + L.gemDepth * 0.82]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.0068 * S, 0.0060 * S, 0.0050 * S, 0.0038 * S], 8, 5);
        animGroup.add(makeMesh(`brooch_ruby_prong_${i + 1}`, prongGeo, matTrim));
        prongGeo.dispose();
    }

    // 7. Seed Pearl Halo & Gold Cup Bezels (Structure Knob: pearlCount)
    const pearlGeo = new THREE.SphereGeometry(L.rPearl, 10, 8);
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPearl * 1.18, 0],
        [L.rPearl * 1.24, L.rPearl * 0.65],
        [L.rPearl * 0.92, L.rPearl * 0.72],
        [0, L.rPearl * 0.35]
    ], 10));
    const haloRx = L.frameRx * 0.84;
    const haloRy = L.frameRy * 0.84;
    for (let i = 0; i < L.pearlCount; i++) {
        const a = (i / L.pearlCount) * Math.PI * 2;
        const px = Math.cos(a) * haloRx;
        const py = L.broochCY + Math.sin(a) * haloRy;
        const cup = makeMesh(`brooch_pearl_cup_${i + 1}`, cupGeo, matTrim);
        cup.position.set(px, py, L.broochZ + L.frameD * 0.44);
        cup.rotation.x = Math.PI * 0.5;
        animGroup.add(cup);

        const pearl = makeMesh(`brooch_halo_pearl_${i + 1}`, pearlGeo, matPearl);
        pearl.position.set(px, py, L.broochZ + L.frameD * 0.44 + L.rPearl * 0.72);
        animGroup.add(pearl);
    }
    pearlGeo.dispose();
    cupGeo.dispose();

    // 8. Four Cardinal Filigree Scrolls
    for (const [label, a0] of [['n', Math.PI * 0.5], ['s', -Math.PI * 0.5], ['e', 0], ['w', Math.PI]]) {
        const dirX = Math.cos(a0);
        const dirY = Math.sin(a0);
        const tanX = -dirY;
        const tanY = dirX;
        const baseR = Math.abs(dirX) > 0.5 ? L.frameRx : L.frameRy;
        const scrollPts = [
            [dirX * baseR * 0.94 - tanX * 0.024 * S, L.broochCY + dirY * baseR * 0.94 - tanY * 0.024 * S, L.broochZ + 0.008 * S],
            [dirX * (baseR + 0.016 * S), L.broochCY + dirY * (baseR + 0.016 * S), L.broochZ + 0.014 * S],
            [dirX * baseR * 0.94 + tanX * 0.024 * S, L.broochCY + dirY * baseR * 0.94 + tanY * 0.024 * S, L.broochZ + 0.008 * S]
        ];
        const scrollGeo = makeTaperedTube(scrollPts, [0.006 * S, 0.009 * S, 0.006 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`brooch_cardinal_scroll_${label}`, scrollGeo, matTrim));
        scrollGeo.dispose();
    }

    // 9. Optional Royal Crown Finial & Teardrop Ruby Pendant (Structure Knob: hasPendantDrop)
    if (L.hasPendantDrop) {
        const crownY = L.broochCY + L.frameRy;
        const crownPts = [
            [-0.036 * S, -0.008 * S],
            [-0.044 * S, 0.022 * S],
            [-0.018 * S, 0.014 * S],
            [0, 0.044 * S],
            [0.018 * S, 0.014 * S],
            [0.044 * S, 0.022 * S],
            [0.036 * S, -0.008 * S]
        ];
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.016 * S, 0.0035 * S, { bevelSegments: 2 }));
        const crownMesh = markNamedPart(makeMesh('brooch_crown_finial', crownGeo, matMetal));
        crownMesh.position.set(0, crownY + 0.004 * S, L.broochZ + 0.002 * S);
        animGroup.add(crownMesh);
        crownGeo.dispose();

        const crownGemRaw = makeLatheProfile([
            [0, 0], [0.012 * S, 0.006 * S], [0.008 * S, 0.015 * S], [0, 0.016 * S]
        ], 8);
        const crownGemGeo = makeFaceted(crownGemRaw);
        const crownGem = makeMesh('brooch_crown_ruby', crownGemGeo, matRubyCore, false);
        crownGem.position.set(0, crownY + 0.016 * S, L.broochZ + 0.010 * S);
        crownGem.rotation.x = Math.PI * 0.5;
        animGroup.add(crownGem);
        crownGemGeo.dispose();

        const bailY = L.broochCY - L.frameRy - 0.004 * S;
        const bailGeo = new THREE.TorusGeometry(0.011 * S, 0.0038 * S, 8, 12);
        const bailMesh = makeMesh('brooch_pendant_bail', bailGeo, matTrim);
        bailMesh.position.set(0, bailY, L.broochZ + 0.008 * S);
        bailMesh.rotation.y = Math.PI * 0.5;
        animGroup.add(bailMesh);
        bailGeo.dispose();

        const dropCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.012 * S], [0.010 * S, 0.008 * S], [0.016 * S, -0.006 * S], [0, -0.008 * S]
        ], 10));
        const dropCap = makeMesh('brooch_pendant_cap', dropCapGeo, matMetal);
        dropCap.position.set(0, bailY - 0.014 * S, L.broochZ + 0.008 * S);
        animGroup.add(dropCap);
        dropCapGeo.dispose();

        const dropRawGeo = makeLatheProfile([
            [0, 0.016 * S],
            [0.014 * S, 0.002 * S],
            [0.022 * S, -0.016 * S],
            [0.015 * S, -0.032 * S],
            [0, -0.038 * S]
        ], 10, [1.0, 1.0, 0.68]);
        const dropFacetedGeo = bakeConvexEdgeHighlight(makeFaceted(dropRawGeo), 0.16, 0.25);
        const dropMesh = markNamedPart(makeMesh('brooch_pendant_ruby', dropFacetedGeo, matRubyCore, false));
        dropMesh.position.set(0, bailY - 0.018 * S, L.broochZ + 0.008 * S);
        animGroup.add(dropMesh);
        dropFacetedGeo.dispose();
    }

    // 10. Articulated Back Pin-Clasp Mechanism (Back-3/4 Authentic Hardware)
    const pinY = L.broochCY + L.frameRy * 0.30;
    const pinSpan = L.frameRx * 0.58;
    const pinZ = L.backZ - 0.012 * S;

    const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.011 * S], [0.009 * S, -0.011 * S], [0.009 * S, 0.011 * S], [0, 0.011 * S]
    ], 10));
    const hingeMesh = makeMesh('brooch_pin_hinge', hingeGeo, matTrim);
    hingeMesh.position.set(-pinSpan, pinY, pinZ + 0.004 * S);
    animGroup.add(hingeMesh);
    hingeGeo.dispose();

    const pinPivot = mountPivotAtLocal('pin_clasp_pivot', animGroup, [-pinSpan, pinY, pinZ], {
        role: 'clasp_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 65] }
    });
    const needleGeo = makeTaperedTube([
        [0, 0, 0],
        [pinSpan * 1.0, 0, -0.003 * S],
        [pinSpan * 2.08, 0, 0]
    ], [L.rPin * 1.15, L.rPin, L.rPin * 0.45], 8, 6);
    pinPivot.add(markNamedPart(makeMesh('brooch_pin_needle', needleGeo, matTrim)));
    needleGeo.dispose();

    const catchPts = [
        [pinSpan, pinY - 0.010 * S, pinZ + 0.008 * S],
        [pinSpan, pinY - 0.010 * S, pinZ - 0.005 * S],
        [pinSpan, pinY + 0.004 * S, pinZ - 0.006 * S],
        [pinSpan, pinY + 0.008 * S, pinZ + 0.005 * S]
    ];
    const catchGeo = makeTaperedTube(catchPts, 0.0045 * S, 8, 6);
    animGroup.add(makeMesh('brooch_pin_catch', catchGeo, matMetal));
    catchGeo.dispose();

    // 11. Standard Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.broochCY, L.broochZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_brooch_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
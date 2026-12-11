// Asset: card_mox_gem | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Faceted Tabletop Mana Mox Gem Relic on Gilded Octagonal Velvet Plinth with Orbiting Astrolabe Ring

export const meta = {
    id: 'card_mox_gem',
    name: 'Card Mox Gem',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_token', 'arcane_relic'],
    sceneTags: ['mox', 'gem', 'card', 'mana', 'relic', 'boardgame', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        moxElement: { type: 'select', group: 'style', default: 'ruby', options: ['ruby', 'sapphire', 'emerald', 'pearl', 'jet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasCrestWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mox Ruby Relic', values: { moxElement: 'ruby', accentColor: '', gemHeightRatio: 1.0, hasOrbitRing: true, hasCrestWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Mox Emerald', values: { moxElement: 'emerald', accentColor: '', gemHeightRatio: 0.80, hasOrbitRing: false, hasCrestWings: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Mox Sapphire', values: { moxElement: 'sapphire', accentColor: '', gemHeightRatio: 1.22, hasOrbitRing: true, hasCrestWings: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Mox Jet', values: { moxElement: 'jet', accentColor: '#00E5FF', gemHeightRatio: 1.05, hasOrbitRing: true, hasCrestWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mox Pearl Solitaire', values: { moxElement: 'pearl', accentColor: '', gemHeightRatio: 1.12, hasOrbitRing: false, hasCrestWings: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['deck_box_relic', 'mana_crystal_die', 'tabletop_life_counter', 'gilded_card_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const moxElement = pick(options.moxElement, ['ruby', 'sapphire', 'emerald', 'pearl', 'jet'], 'ruby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemHeightRatio = clamp(options.gemHeightRatio, 0.78, 1.25, 1.0);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasCrestWings = options.hasCrestWings !== undefined ? Boolean(options.hasCrestWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ moxElement, accentColor, gemHeightRatio, hasOrbitRing, hasCrestWings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: moxElement === 'jet' || moxElement === 'pearl' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        ruby: { gem: '#E63946', shell: '#FF9AA2', metal: '#D4A24C', trim: '#5B4028', velvet: '#7A1F2B', wood: '#5E3B22', label: 'MOX RUBY', glyph: 'R' },
        sapphire: { gem: '#2F6FD6', shell: '#9CD4FF', metal: '#C4D0DC', trim: '#3D4B5C', velvet: '#1D3557', wood: '#4C3626', label: 'MOX SAPPHIRE', glyph: 'U' },
        emerald: { gem: '#2EB872', shell: '#98F5C4', metal: '#C99A45', trim: '#3E4F3A', velvet: '#1E4D35', wood: '#5A3D24', label: 'MOX EMERALD', glyph: 'G' },
        pearl: { gem: '#FFF0CC', shell: '#FFF9EC', metal: '#D99B78', trim: '#634A42', velvet: '#4A2B4F', wood: '#6B4930', label: 'MOX PEARL', glyph: 'W' },
        jet: { gem: '#7B42F6', shell: '#C8A8FF', metal: '#B8934A', trim: '#2E3038', velvet: '#272936', wood: '#382B26', label: 'MOX JET', glyph: 'B' }
    };
    const pal = PALETTES[moxElement] || PALETTES.ruby;
    const coreHex = resolveHex(accentColor, pal.gem);

    const plinthH = 0.056 * S;
    const stepH = 0.018 * S;
    const cushionTopY = plinthH + stepH + 0.030 * S;
    const colletTopY = cushionTopY + 0.056 * S;
    const gemH = 0.215 * S * gemHeightRatio;
    const gemCenterY = colletTopY + gemH * 0.44;
    const rGem = 0.086 * S;
    const rOrbitRing = (hasCrestWings ? 0.228 : 0.158) * S;

    const L = strictLayout({
        S,
        rPlinth: 0.145 * S,
        plinthH,
        stepH,
        cushionTopY,
        colletTopY,
        rGem,
        gemH,
        gemCenterY,
        rOrbitRing,
        rMedallion: 0.044 * S,
        wingBackZ: -rGem - 0.034 * S,
        hasOrbitRing,
        hasCrestWings
    });

    const matWood = makeMat('mat_mox_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matVelvet = makeMat('mat_mox_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_mox_gold', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_mox_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.42,
        hdrMetalness: 0.72
    });
    const matRing = makeMat('mat_mox_orbit_ring', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matGemShell = makeMat('mat_mox_gem_shell', 'glass_clear', {
        color: pal.shell,
        roughness: 0.09,
        metalness: 0.14,
        transparent: true,
        opacity: 0.48,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matGemCore = makeMat('mat_mox_gem_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_mox_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#231A14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(58, h * 0.5 - 24);
        ctx.lineTo(80, h * 0.5);
        ctx.lineTo(58, h * 0.5 + 24);
        ctx.lineTo(36, h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.56, h * 0.52, w * 0.68);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.20, transparent: false });

    const matBackMedallionDecal = makeCanvasDecal('mat_mox_back_medallion', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = pal.velvet;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) * 0.25;
            const r = i % 2 === 0 ? rad * 0.72 : rad * 0.34;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.glyph, cx, cy + 3, w * 0.42);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.moxElement] || PALETTES.ruby;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_mox_wood) matByName.mat_mox_wood.color.set(p.wood);
        if (matByName.mat_mox_velvet) matByName.mat_mox_velvet.color.set(p.velvet);
        if (matByName.mat_mox_gold) matByName.mat_mox_gold.color.set(p.metal);
        if (matByName.mat_mox_trim) matByName.mat_mox_trim.color.set(p.trim);
        if (matByName.mat_mox_orbit_ring) matByName.mat_mox_orbit_ring.color.set(p.metal);
        if (matByName.mat_mox_gem_shell) matByName.mat_mox_gem_shell.color.set(p.shell);
        if (matByName.mat_mox_gem_core) {
            matByName.mat_mox_gem_core.color.set(g);
            setDayEmissive(matByName.mat_mox_gem_core, g, 0.35);
            setNightEmissive(matByName.mat_mox_gem_core, g, 1.45);
        }
    });

    // 1. Octagonal Plinth Base, Stepped Bezel & Velvet Cushion
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.68],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('mox_plinth_base', plinthGeo, matWood)));
    plinthGeo.dispose();

    const stepGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.82, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.82, L.plinthH + L.stepH],
        [L.rPlinth * 0.74, L.plinthH + L.stepH],
        [0, L.plinthH + L.stepH]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('mox_plinth_bezel_step', stepGeo, matGold)));
    stepGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, L.plinthH + L.stepH - 0.004 * S],
        [L.rPlinth * 0.68, L.plinthH + L.stepH - 0.004 * S],
        [L.rPlinth * 0.64, L.plinthH + L.stepH + 0.016 * S],
        [L.rPlinth * 0.44, L.plinthH + L.stepH + 0.028 * S],
        [0, L.cushionTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('mox_velvet_cushion', cushionGeo, matVelvet)));
    cushionGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.008 * S, 2, 2.3));
    const studGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const foot = makeMesh(`mox_corner_foot_${i + 1}`, footGeo, matTrim);
        foot.position.set(c * L.rPlinth * 0.84, 0.014 * S, s * L.rPlinth * 0.84);
        foot.rotation.y = -ang;
        animGroup.add(foot);

        const stud = makeMesh(`mox_plinth_stud_${i + 1}`, studGeo, matGold);
        stud.position.set(c * L.rPlinth * 0.78, L.plinthH + L.stepH * 0.65, s * L.rPlinth * 0.78);
        animGroup.add(stud);
    }
    footGeo.dispose();
    studGeo.dispose();

    // Front Card Nameplate & Decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.114 * S, 0.036 * S, 0.024 * S, 0.004 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('mox_plaque_frame', plaqueGeo, matGold));
    plaqueMesh.position.set(0, L.plinthH * 0.50, L.rPlinth * 0.96);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('mox_plaque_decal', plaqueMesh, matPlaqueDecal, [0.098 * S, 0.026 * S], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // 2. Gilded Collet Pedestal & 4 Sculpted Prong Claws
    const colletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cushionTopY - 0.012 * S],
        [0.052 * S, L.cushionTopY - 0.012 * S],
        [0.044 * S, L.cushionTopY + 0.012 * S],
        [0.028 * S, L.cushionTopY + 0.028 * S],
        [0.058 * S, L.colletTopY - 0.008 * S],
        [0.068 * S, L.colletTopY],
        [0.048 * S, L.colletTopY],
        [0, L.colletTopY - 0.016 * S]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('mox_collet_cup', colletGeo, matGold)));
    colletGeo.dispose();

    const colletBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.026 * S, L.cushionTopY + 0.020 * S],
        [0.038 * S, L.cushionTopY + 0.024 * S],
        [0.038 * S, L.cushionTopY + 0.034 * S],
        [0.026 * S, L.cushionTopY + 0.038 * S]
    ], 12));
    animGroup.add(makeMesh('mox_collet_ring', colletBandGeo, matTrim));
    colletBandGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rBase = 0.046 * S;
        const rMid = L.rGem + 0.014 * S;
        const rTip = L.rGem * 0.84;
        const clawPts = [
            [c * rBase, L.colletTopY - 0.018 * S, s * rBase],
            [c * (rMid * 0.88), L.gemCenterY - L.gemH * 0.24, s * (rMid * 0.88)],
            [c * rMid, L.gemCenterY + L.gemH * 0.04, s * rMid],
            [c * (rMid * 0.96), L.gemCenterY + L.gemH * 0.18, s * (rMid * 0.96)],
            [c * rTip, L.gemCenterY + L.gemH * 0.26, s * rTip]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.007 * S, 0.005 * S], 12, 6, { profile: 'd_trim' });
        animGroup.add(markNamedPart(makeMesh(`mox_prong_claw_${i + 1}`, clawGeo, matGold)));
        clawGeo.dispose();
    }

    // 3. Hero Faceted Mox Gemstone (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });

    const gemRawGeo = makeLatheProfile([
        [0, -L.gemH * 0.50],
        [L.rGem * 0.48, -L.gemH * 0.30],
        [L.rGem * 0.96, -L.gemH * 0.08],
        [L.rGem, L.gemH * 0.04],
        [L.rGem * 0.68, L.gemH * 0.36],
        [L.rGem * 0.36, L.gemH * 0.50],
        [0, L.gemH * 0.50]
    ], 8);
    const gemShellGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo), 0.16);
    corePivot.add(markNamedPart(makeMesh('mox_gem_outer_shell', gemShellGeo, matGemShell, false)));
    gemShellGeo.dispose();

    const heartRawGeo = makeLatheProfile([
        [0, -L.gemH * 0.32],
        [L.rGem * 0.54, -L.gemH * 0.04],
        [L.rGem * 0.58, L.gemH * 0.05],
        [L.rGem * 0.34, L.gemH * 0.28],
        [0, L.gemH * 0.34]
    ], 6);
    const heartGeo = makeFaceted(heartRawGeo);
    corePivot.add(markNamedPart(makeMesh('mox_gem_inner_heart', heartGeo, matGemCore, false)));
    heartGeo.dispose();

    // 4. Optional Gilded Card-Crest Wings & Rear Medallion (structure knob)
    if (L.hasCrestWings) {
        const spineTopY = L.gemCenterY + L.gemH * 0.58;
        const spinePts = [
            [0, L.plinthH * 0.50, -L.rPlinth * 0.68],
            [0, L.colletTopY, L.wingBackZ - 0.008 * S],
            [0, L.gemCenterY + L.gemH * 0.10, L.wingBackZ],
            [0, spineTopY, L.wingBackZ + 0.008 * S]
        ];
        const spineGeo = makeTaperedTube(spinePts, [0.018 * S, 0.015 * S, 0.014 * S, 0.010 * S], 12, 8, { profile: 'd_trim' });
        animGroup.add(markNamedPart(makeMesh('mox_crest_spine', spineGeo, matTrim)));
        spineGeo.dispose();

        const wingShape = [
            [0.004 * S, -0.055 * S],
            [0.068 * S, -0.042 * S],
            [0.124 * S, 0.018 * S],
            [0.132 * S, 0.072 * S],
            [0.088 * S, 0.118 * S],
            [0.042 * S, 0.086 * S],
            [0.004 * S, 0.095 * S]
        ];
        const wingGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(wingShape, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
        const wingL = markNamedPart(makeMesh('mox_crest_wing_l', wingGeoL, matGold));
        wingL.position.set(0, L.gemCenterY + 0.010 * S, L.wingBackZ);
        animGroup.add(wingL);
        wingGeoL.dispose();

        const wingShapeR = wingShape.map(([x, y]) => [-x, y]).reverse();
        const wingGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(wingShapeR, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
        const wingR = markNamedPart(makeMesh('mox_crest_wing_r', wingGeoR, matGold));
        wingR.position.set(0, L.gemCenterY + 0.010 * S, L.wingBackZ);
        animGroup.add(wingR);
        wingGeoR.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, spineTopY - 0.010 * S],
            [0.018 * S, spineTopY + 0.004 * S],
            [0.012 * S, spineTopY + 0.028 * S],
            [0, spineTopY + 0.042 * S]
        ], 8));
        const finialMesh = makeMesh('mox_crest_finial', finialGeo, matGold);
        finialMesh.position.set(0, 0, L.wingBackZ + 0.008 * S);
        animGroup.add(finialMesh);
        finialGeo.dispose();

        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S],
            [L.rMedallion, -0.010 * S],
            [L.rMedallion, 0.006 * S],
            [L.rMedallion * 0.86, 0.010 * S],
            [0, 0.010 * S]
        ], 16));
        medGeo.rotateX(Math.PI * 0.5);
        const medMesh = markNamedPart(makeMesh('mox_rear_medallion', medGeo, matGold));
        medMesh.position.set(0, L.gemCenterY + 0.010 * S, L.wingBackZ - 0.012 * S);
        animGroup.add(medMesh);
        medGeo.dispose();

        mountSurfaceDecal('mox_rear_medallion_decal', medMesh, matBackMedallionDecal, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
            face: '-z',
            shape: 'circle',
            surfaceOffset: 0.0045
        });
    }

    // 5. Optional Orbiting Arcane Astrolabe Ring (ring_1_pivot)
    if (L.hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.gemCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.18, 0, -0.12], pos: [0, 0, 0] });

        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rOrbitRing - 0.009 * S, -0.006 * S],
            [L.rOrbitRing + 0.009 * S, -0.006 * S],
            [L.rOrbitRing + 0.009 * S, 0.006 * S],
            [L.rOrbitRing - 0.009 * S, 0.006 * S],
            [L.rOrbitRing - 0.009 * S, -0.006 * S]
        ], 24));
        const ringMesh = markNamedPart(makeMesh('mox_orbit_astrolabe_ring', ringGeo, matRing));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const pipRawGeo = new THREE.OctahedronGeometry(0.014 * S, 0);
        const pipGeo = makeFaceted(pipRawGeo);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const pip = makeMesh(`mox_orbit_mana_pip_${i + 1}`, pipGeo, matGemCore, false);
            pip.position.set(Math.cos(a) * L.rOrbitRing, 0, Math.sin(a) * L.rOrbitRing);
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.gemCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mox_gem_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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
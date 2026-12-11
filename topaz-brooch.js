// Asset: topaz_brooch | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Imperial faceted topaz brooch on a sculpted gilded display stand with filigree scrollwork, drop pendant, and rear pin-clasp hardware.
// Rig: handheld_showcase (core_pivot + pickup_center socket + auto-bottom plinth alignment).

export const meta = {
    id: 'topaz_brooch',
    name: 'Imperial Topaz Brooch',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_relic'],
    sceneTags: ['topaz', 'brooch', 'jewelry', 'gem', 'relic', 'loot', 'pickup', 'royal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemAspect: { type: 'number', group: 'proportion', default: 1.24, min: 1.0, max: 1.48, step: 0.08 },
        hasFiligreeHalo: { type: 'boolean', group: 'structure', default: true },
        hasDropPendant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Topaz Brooch',
            values: { rarity: 'epic', accentColor: '', gemAspect: 1.24, hasFiligreeHalo: true, hasDropPendant: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Signet Pin',
            values: { rarity: 'rare', accentColor: '', gemAspect: 1.0, hasFiligreeHalo: false, hasDropPendant: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Sovereign Sunburst Brooch',
            values: { rarity: 'legendary', accentColor: '', gemAspect: 1.42, hasFiligreeHalo: true, hasDropPendant: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Radiant Solar Relic',
            values: { rarity: 'epic', accentColor: '#FF9E2C', gemAspect: 1.32, hasFiligreeHalo: true, hasDropPendant: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Teardrop Cloak Clasp',
            values: { rarity: 'legendary', accentColor: '#FF6B35', gemAspect: 1.16, hasFiligreeHalo: false, hasDropPendant: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'imperial_ruby_signet', 'velvet_jewelry_display_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemAspect = clamp(options.gemAspect, 1.0, 1.48, 1.24);
    const hasFiligreeHalo = options.hasFiligreeHalo !== undefined ? Boolean(options.hasFiligreeHalo) : true;
    const hasDropPendant = options.hasDropPendant !== undefined ? Boolean(options.hasDropPendant) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemAspect, hasFiligreeHalo, hasDropPendant, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { gem: '#F6B93B', metal: '#C6CED8', trim: '#8F9AA8', velvet: '#273C75', wood: '#5A3A22' },
        epic: { gem: '#F59E0B', metal: '#D4A24C', trim: '#B37E2A', velvet: '#6B1D2F', wood: '#5A3A22' },
        legendary: { gem: '#FF7B00', metal: '#E8BC52', trim: '#C48A28', velvet: '#4A1942', wood: '#4A2C18' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rGemX = 0.082 * S;
    const rGemY = rGemX * gemAspect;
    const bezelRim = 0.026 * S;
    const rBezelX = rGemX + bezelRim;
    const rBezelY = rGemY + bezelRim;
    const plinthH = 0.036 * S;
    const pendantClearH = hasDropPendant ? 0.072 * S : 0.024 * S;
    const centerY = plinthH + pendantClearH + rBezelY;

    const L = strictLayout({
        S,
        gemAspect,
        hasFiligreeHalo,
        hasDropPendant,
        rGemX,
        rGemY,
        bezelRim,
        rBezelX,
        rBezelY,
        bezelDepth: 0.030 * S,
        plinthW: Math.max(0.24 * S, rBezelX * 2.15),
        plinthH,
        plinthD: 0.145 * S,
        centerY,
        gemZ: 0.012 * S,
        velvetZ: -0.008 * S,
        backPlateZ: -0.020 * S,
        rBead: 0.0075 * S,
        rPin: 0.0045 * S,
        rPendant: 0.022 * S
    });

    const matMetal = makeMat('mat_brooch_gold', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_brooch_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matVelvet = makeMat('mat_brooch_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_brooch_plinth', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02
    });
    const matTopaz = makeMat('mat_brooch_topaz', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.18,
        hdrClearcoat: 0.90,
        hdrClearcoatRoughness: 0.08,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matPearl = makeMat('mat_brooch_pearl', 'primary_surface', {
        color: '#FFF6E5',
        roughness: 0.18,
        metalness: 0.12
    });

    const matHallmark = makeCanvasDecal('mat_brooch_hallmark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = Math.min(w, h) * 0.45;
        ctx.strokeStyle = '#7A5418';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#9E7024';
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#6E4712';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.52);
        ctx.lineTo(cx + rad * 0.30, cy - rad * 0.04);
        ctx.lineTo(cx, cy + rad * 0.34);
        ctx.lineTo(cx - rad * 0.30, cy - rad * 0.04);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#52340B';
        ctx.font = `bold ${Math.round(h * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TOPAZ 24K', cx, cy + rad * 0.54, rad * 1.35);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_brooch_gold) matByName.mat_brooch_gold.color.set(p.metal);
        if (matByName.mat_brooch_trim) matByName.mat_brooch_trim.color.set(p.trim);
        if (matByName.mat_brooch_velvet) matByName.mat_brooch_velvet.color.set(p.velvet);
        if (matByName.mat_brooch_plinth) matByName.mat_brooch_plinth.color.set(p.wood);
        if (matByName.mat_brooch_topaz) {
            matByName.mat_brooch_topaz.color.set(g);
            setDayEmissive(matByName.mat_brooch_topaz, g, 0.22);
            setNightEmissive(matByName.mat_brooch_topaz, g, 1.35);
        }
    });

    const sampleOvalPts = (rx, ry, count, clockwise = false) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2 * (clockwise ? -1 : 1);
            pts.push([Math.cos(a) * rx, Math.sin(a) * ry]);
        }
        return pts;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.009 * S, 2, 2.35));
    const plinthMesh = markNamedPart(makeMesh('brooch_stand_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthVelvetGeo = makeRoundedBox(L.plinthW - 0.022 * S, 0.010 * S, L.plinthD - 0.022 * S, 0.004 * S, 2, 2.2);
    const plinthVelvet = makeMesh('brooch_stand_velvet', plinthVelvetGeo, matVelvet);
    plinthVelvet.position.set(0, L.plinthH + 0.002 * S, 0);
    animGroup.add(plinthVelvet);
    plinthVelvetGeo.dispose();

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const attachAng = sgn > 0 ? -Math.PI * 0.34 : -Math.PI * 0.66;
        const ax = Math.cos(attachAng) * (L.rBezelX * 0.88);
        const ay = L.centerY + Math.sin(attachAng) * (L.rBezelY * 0.88);
        const cradlePts = [
            [sgn * L.plinthW * 0.30, L.plinthH - 0.008 * S, 0.012 * S],
            [sgn * L.plinthW * 0.34, L.plinthH + (ay - L.plinthH) * 0.42, 0.006 * S],
            [ax * 1.04, ay - 0.010 * S, -0.002 * S],
            [ax * 0.92, ay + 0.008 * S, -0.006 * S]
        ];
        const cradleGeo = bakeConvexEdgeHighlight(makeTaperedTube(cradlePts, [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S], 12, 8, { profile: 'strap', aspect: 1.35 }));
        animGroup.add(makeMesh(`brooch_stand_cradle_${side}`, cradleGeo, matTrim));
        cradleGeo.dispose();
    }

    const outerBezelPts = sampleOvalPts(L.rBezelX, L.rBezelY, 24, false);
    const innerBezelPts = sampleOvalPts(L.rGemX * 0.94, L.rGemY * 0.94, 24, true);
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerBezelPts, L.bezelDepth, 0.006 * S, {
        axis: 'z',
        bevelSegments: 2,
        holes: [innerBezelPts]
    }));
    const bezelMesh = markNamedPart(makeMesh('brooch_bezel_frame', bezelGeo, matMetal));
    bezelMesh.position.set(0, L.centerY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const innerRimOuter = sampleOvalPts(L.rGemX * 1.06, L.rGemY * 1.06, 20, false);
    const innerRimHole = sampleOvalPts(L.rGemX * 0.92, L.rGemY * 0.92, 20, true);
    const innerRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerRimOuter, 0.016 * S, 0.003 * S, {
        axis: 'z',
        bevelSegments: 1,
        holes: [innerRimHole]
    }));
    const innerRimMesh = makeMesh('brooch_bezel_inner_rim', innerRimGeo, matTrim);
    innerRimMesh.position.set(0, L.centerY, 0.012 * S);
    animGroup.add(innerRimMesh);
    innerRimGeo.dispose();

    const velvetPts = sampleOvalPts(L.rBezelX * 0.91, L.rBezelY * 0.91, 20, false);
    const velvetGeo = makeBeveledExtrude(velvetPts, 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const velvetMesh = makeMesh('brooch_velvet_backing', velvetGeo, matVelvet);
    velvetMesh.position.set(0, L.centerY, L.velvetZ);
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    const backPlatePts = sampleOvalPts(L.rBezelX * 0.84, L.rBezelY * 0.84, 20, false);
    const backPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backPlatePts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    const backPlateMesh = markNamedPart(makeMesh('brooch_back_plate', backPlateGeo, matTrim));
    backPlateMesh.position.set(0, L.centerY, L.backPlateZ);
    animGroup.add(backPlateMesh);
    backPlateGeo.dispose();

    const hallmarkDiam = Math.min(L.rBezelX, L.rBezelY) * 1.08;
    mountSurfaceDecal('brooch_hallmark_decal', backPlateMesh, matHallmark, [hallmarkDiam, hallmarkDiam], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, L.gemZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const gemRawGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rGemX * 0.62, -0.012 * S],
        [L.rGemX * 0.98, 0.0],
        [L.rGemX * 0.96, 0.010 * S],
        [L.rGemX * 0.72, 0.030 * S],
        [L.rGemX * 0.44, 0.036 * S],
        [0, 0.036 * S]
    ], 10, [1, 1, L.gemAspect]);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo), 0.16);
    const gemMesh = markNamedPart(makeMesh('brooch_topaz_core', gemGeo, matTopaz));
    gemMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const tableRawGeo = makeLatheProfile([
        [0, 0.034 * S],
        [L.rGemX * 0.42, 0.034 * S],
        [L.rGemX * 0.30, 0.041 * S],
        [0, 0.041 * S]
    ], 8, [1, 1, L.gemAspect]);
    const tableGeo = bakeConvexEdgeHighlight(makeFaceted(tableRawGeo), 0.18);
    const tableMesh = makeMesh('brooch_topaz_table', tableGeo, matTopaz);
    tableMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(tableMesh);
    tableGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const prongPts = [
            [c * (L.rGemX * 1.08), L.centerY + s * (L.rGemY * 1.08), 0.008 * S],
            [c * (L.rGemX * 1.04), L.centerY + s * (L.rGemY * 1.04), 0.030 * S],
            [c * (L.rGemX * 0.82), L.centerY + s * (L.rGemY * 0.82), 0.044 * S],
            [c * (L.rGemX * 0.68), L.centerY + s * (L.rGemY * 0.68), 0.041 * S]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.0045 * S], 10, 6, { profile: 'strap' }));
        animGroup.add(makeMesh(`brooch_prong_${i + 1}`, prongGeo, matMetal));
        prongGeo.dispose();
    }

    const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const bead = makeMesh(`brooch_milgrain_${i + 1}`, beadGeo, matMetal);
        bead.position.set(
            Math.cos(ang) * (L.rGemX + L.bezelRim * 0.55),
            L.centerY + Math.sin(ang) * (L.rGemY + L.bezelRim * 0.55),
            L.bezelDepth * 0.5 + 0.003 * S
        );
        animGroup.add(bead);
    }
    beadGeo.dispose();

    const pinZ = L.backPlateZ - 0.016 * S;
    const pinHalfSpan = L.rBezelX * 0.62;
    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.2));
    const hingeMesh = makeMesh('brooch_pin_hinge', hingeGeo, matMetal);
    hingeMesh.position.set(pinHalfSpan, L.centerY + 0.012 * S, L.backPlateZ - 0.010 * S);
    animGroup.add(hingeMesh);
    hingeGeo.dispose();

    const catchPts = [
        [-pinHalfSpan, L.centerY + 0.012 * S, L.backPlateZ - 0.002 * S],
        [-pinHalfSpan, L.centerY + 0.012 * S, pinZ - 0.004 * S],
        [-pinHalfSpan - 0.010 * S, L.centerY + 0.002 * S, pinZ - 0.004 * S],
        [-pinHalfSpan + 0.004 * S, L.centerY - 0.004 * S, pinZ + 0.002 * S]
    ];
    const catchGeo = bakeConvexEdgeHighlight(makeTaperedTube(catchPts, 0.0055 * S, 10, 6));
    animGroup.add(makeMesh('brooch_pin_catch', catchGeo, matMetal));
    catchGeo.dispose();

    const needlePts = [
        [pinHalfSpan, L.centerY + 0.012 * S, pinZ],
        [0, L.centerY + 0.012 * S, pinZ - 0.003 * S],
        [-pinHalfSpan - 0.022 * S, L.centerY + 0.012 * S, pinZ]
    ];
    const needleGeo = makeTaperedTube(needlePts, [L.rPin * 1.1, L.rPin, L.rPin * 0.35], 10, 6);
    animGroup.add(markNamedPart(makeMesh('brooch_pin_needle', needleGeo, matMetal)));
    needleGeo.dispose();

    if (hasFiligreeHalo) {
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const upperScrollPts = [
                [sgn * (L.rBezelX * 0.78), L.centerY + L.rBezelY * 0.56, 0.002 * S],
                [sgn * (L.rBezelX + 0.036 * S), L.centerY + L.rBezelY * 0.44, 0.008 * S],
                [sgn * (L.rBezelX + 0.052 * S), L.centerY + L.rBezelY * 0.10, 0.006 * S],
                [sgn * (L.rBezelX + 0.022 * S), L.centerY - L.rBezelY * 0.08, 0.004 * S]
            ];
            const upperScrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(upperScrollPts, [0.008 * S, 0.010 * S, 0.0085 * S, 0.006 * S], 12, 6, { profile: 'd_trim' }));
            animGroup.add(makeMesh(`brooch_filigree_upper_${side}`, upperScrollGeo, matMetal));
            upperScrollGeo.dispose();

            const lowerScrollPts = [
                [sgn * (L.rBezelX * 0.86), L.centerY - L.rBezelY * 0.34, 0.002 * S],
                [sgn * (L.rBezelX + 0.038 * S), L.centerY - L.rBezelY * 0.24, 0.006 * S],
                [sgn * (L.rBezelX + 0.028 * S), L.centerY - L.rBezelY * 0.58, 0.004 * S],
                [sgn * (L.rBezelX * 0.52), L.centerY - L.rBezelY * 0.82, 0.002 * S]
            ];
            const lowerScrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(lowerScrollPts, [0.008 * S, 0.009 * S, 0.0075 * S, 0.006 * S], 12, 6, { profile: 'd_trim' }));
            animGroup.add(makeMesh(`brooch_filigree_lower_${side}`, lowerScrollGeo, matMetal));
            lowerScrollGeo.dispose();

            const sidePearlGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
            const sidePearl = makeMesh(`brooch_side_pearl_${side}`, sidePearlGeo, matPearl);
            sidePearl.position.set(sgn * (L.rBezelX + 0.026 * S), L.centerY + 0.006 * S, 0.010 * S);
            animGroup.add(sidePearl);
            sidePearlGeo.dispose();
        }

        const crestPts = [
            [-0.032 * S, L.centerY + L.rBezelY * 0.90, 0.002 * S],
            [-0.018 * S, L.centerY + L.rBezelY + 0.030 * S, 0.008 * S],
            [0, L.centerY + L.rBezelY + 0.048 * S, 0.010 * S],
            [0.018 * S, L.centerY + L.rBezelY + 0.030 * S, 0.008 * S],
            [0.032 * S, L.centerY + L.rBezelY * 0.90, 0.002 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeTaperedTube(crestPts, [0.007 * S, 0.009 * S, 0.010 * S, 0.009 * S, 0.007 * S], 12, 6, { profile: 'd_trim' }));
        animGroup.add(markNamedPart(makeMesh('brooch_crown_crest', crestGeo, matMetal)));
        crestGeo.dispose();

        const crestGemRaw = makeLatheProfile([
            [0, -0.008 * S],
            [0.016 * S, 0.0],
            [0.011 * S, 0.012 * S],
            [0, 0.014 * S]
        ], 8);
        const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(crestGemRaw), 0.16);
        const crestGem = makeMesh('brooch_crown_gem', crestGemGeo, matTopaz);
        crestGem.rotation.x = Math.PI * 0.5;
        crestGem.position.set(0, L.centerY + L.rBezelY + 0.020 * S, 0.012 * S);
        animGroup.add(crestGem);
        crestGemGeo.dispose();
    }

    if (hasDropPendant) {
        const bailTopY = L.centerY - L.rBezelY + 0.008 * S;
        const bailPts = [
            [-0.012 * S, bailTopY, 0.006 * S],
            [-0.010 * S, bailTopY - 0.020 * S, 0.010 * S],
            [0, bailTopY - 0.026 * S, 0.011 * S],
            [0.010 * S, bailTopY - 0.020 * S, 0.010 * S],
            [0.012 * S, bailTopY, 0.006 * S]
        ];
        const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailPts, 0.0055 * S, 10, 6));
        animGroup.add(makeMesh('brooch_pendant_bail', bailGeo, matMetal));
        bailGeo.dispose();

        const dropCenterY = bailTopY - 0.044 * S;
        const dropCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.014 * S],
            [0.013 * S, 0.014 * S],
            [0.017 * S, 0.004 * S],
            [0, 0.004 * S]
        ], 10));
        const dropCap = makeMesh('brooch_pendant_cap', dropCapGeo, matMetal);
        dropCap.position.set(0, dropCenterY + 0.012 * S, 0.010 * S);
        animGroup.add(dropCap);
        dropCapGeo.dispose();

        const dropRawGeo = makeLatheProfile([
            [0, -0.026 * S],
            [L.rPendant * 0.72, -0.016 * S],
            [L.rPendant, -0.002 * S],
            [L.rPendant * 0.62, 0.016 * S],
            [0, 0.022 * S]
        ], 8);
        const dropGeo = bakeConvexEdgeHighlight(makeFaceted(dropRawGeo), 0.16);
        const dropMesh = markNamedPart(makeMesh('brooch_pendant_gem', dropGeo, matTopaz));
        dropMesh.position.set(0, dropCenterY, 0.010 * S);
        animGroup.add(dropMesh);
        dropGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_topaz_brooch', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
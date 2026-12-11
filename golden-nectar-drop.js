// Asset: golden_nectar_drop | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi golden nectar drop relic inside a gilded honeycomb calyx with orbiting pollen halo.
// Rig: handheld_showcase (core_pivot + optional ring_1_pivot), pickup_center socket, capsule collider.

export const meta = {
    id: 'golden_nectar_drop',
    name: 'Golden Nectar Drop',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic', 'consumable_heal'],
    sceneTags: ['nectar', 'honey', 'drop', 'golden', 'powerup', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        nectarGrade: { type: 'select', group: 'style', default: 'sun_gold', options: ['sun_gold', 'royal_amber', 'moon_blossom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dropPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.18, step: 0.06 },
        hasPollenHalo: { type: 'boolean', group: 'structure', default: true },
        hasLeafGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sun Gold Nectar',
            values: { nectarGrade: 'sun_gold', accentColor: '', dropPlumpness: 1.0, hasPollenHalo: true, hasLeafGarnish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dewdrop Bud',
            values: { nectarGrade: 'sun_gold', accentColor: '', dropPlumpness: 0.82, hasPollenHalo: false, hasLeafGarnish: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Royal Sovereign Drop',
            values: { nectarGrade: 'royal_amber', accentColor: '', dropPlumpness: 1.18, hasPollenHalo: true, hasLeafGarnish: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Blossom Glow',
            values: { nectarGrade: 'moon_blossom', accentColor: '#FF9E2C', dropPlumpness: 1.06, hasPollenHalo: true, hasLeafGarnish: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Botanical Calyx Drop',
            values: { nectarGrade: 'royal_amber', accentColor: '#FFB732', dropPlumpness: 0.94, hasPollenHalo: false, hasLeafGarnish: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['honeycomb_mana_crystal', 'golden_sunburst_coin', 'emerald_dew_flask', 'botanical_shrine_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const nectarGrade = pick(options.nectarGrade, ['sun_gold', 'royal_amber', 'moon_blossom'], 'sun_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dropPlumpness = clamp(options.dropPlumpness, 0.82, 1.18, 1.0);
    const hasPollenHalo = options.hasPollenHalo !== undefined ? Boolean(options.hasPollenHalo) : true;
    const hasLeafGarnish = options.hasLeafGarnish !== undefined ? Boolean(options.hasLeafGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ nectarGrade, accentColor, dropPlumpness, hasPollenHalo, hasLeafGarnish, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: nectarGrade === 'royal_amber' ? 'legendary' : (nectarGrade === 'moon_blossom' ? 'epic' : 'rare')
    });

    const PALETTES = {
        sun_gold: {
            core: '#FFB81C',
            emissive: '#FF9E2C',
            dew: '#FFF4CC',
            brass: '#D4A24C',
            wood: '#6E4726',
            leaf: '#3B8C5A',
            gem: '#FFE066'
        },
        royal_amber: {
            core: '#F58216',
            emissive: '#FF6B1A',
            dew: '#FFE8B8',
            brass: '#E2B14B',
            wood: '#5A3A22',
            leaf: '#2E6F40',
            gem: '#FFAD33'
        },
        moon_blossom: {
            core: '#F7C948',
            emissive: '#FFD166',
            dew: '#E8F7FF',
            brass: '#C9B37E',
            wood: '#4E3B4B',
            leaf: '#388E7A',
            gem: '#7CE8FF'
        }
    };
    const pal = PALETTES[nectarGrade] || PALETTES.sun_gold;
    const coreHex = resolveHex(accentColor, pal.core);
    const glowHex = resolveHex(accentColor, pal.emissive);

    const L = strictLayout({
        S,
        plinthH: 0.032 * S,
        rPlinth: 0.145 * S,
        calyxH: 0.056 * S,
        rCalyxTop: 0.118 * S,
        dropBaseY: 0.052 * S,
        dropH: 0.345 * S,
        rDropMax: 0.128 * S * dropPlumpness,
        haloCenterY: 0.215 * S,
        rHalo: 0.128 * S * dropPlumpness + 0.052 * S,
        rHaloTube: 0.0085 * S,
        rMedallion: 0.032 * S,
        crownBaseY: 0.378 * S
    });

    const matWood = makeMat('mat_calyx_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'bark',
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_calyx_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_nectar_leaf', 'organic_skin', {
        color: pal.leaf,
        roughness: 0.44,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matCore = makeMat('mat_nectar_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.14,
        metalness: 0.06,
        aoAxis: 'radial_y',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matDew = makeMat('mat_dew_shell', 'glass_clear', {
        color: pal.dew,
        roughness: 0.08,
        metalness: 0.10,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matGem = makeMat('mat_pollen_gem', 'secondary_trim', {
        color: pal.gem,
        roughness: 0.18,
        metalness: 0.20,
        aoAxis: 'uniform',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_pollen_halo', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });

    const matCrestDecal = makeCanvasDecal('mat_nectar_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#4B2E17';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFCE54';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI / 6;
            const px = cx + Math.cos(a) * r * 0.58;
            const py = cy + Math.sin(a) * r * 0.58;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#FFB81C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.36);
        ctx.bezierCurveTo(cx + r * 0.28, cy + r * 0.04, cx + r * 0.24, cy + r * 0.36, cx, cy + r * 0.36);
        ctx.bezierCurveTo(cx - r * 0.24, cy + r * 0.36, cx - r * 0.28, cy + r * 0.04, cx, cy - r * 0.36);
        ctx.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.25,
        dayEmissive: '#FF9E2C',
        dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFB81C',
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.nectarGrade] || PALETTES.sun_gold;
        const cHex = rHex(applied.accentColor, p.core);
        const eHex = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_calyx_wood) matByName.mat_calyx_wood.color.set(p.wood);
        if (matByName.mat_calyx_brass) matByName.mat_calyx_brass.color.set(p.brass);
        if (matByName.mat_pollen_halo) matByName.mat_pollen_halo.color.set(p.brass);
        if (matByName.mat_nectar_leaf) matByName.mat_nectar_leaf.color.set(p.leaf);
        if (matByName.mat_dew_shell) matByName.mat_dew_shell.color.set(p.dew);
        if (matByName.mat_nectar_core) {
            matByName.mat_nectar_core.color.set(cHex);
            setDayEmissive(matByName.mat_nectar_core, eHex, 0.32);
            setNightEmissive(matByName.mat_nectar_core, eHex, 1.35);
        }
        if (matByName.mat_pollen_gem) {
            matByName.mat_pollen_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_pollen_gem, eHex, 0.18);
            setNightEmissive(matByName.mat_pollen_gem, eHex, 0.85);
        }
    });

    const evalDropR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t <= 0.001 || t >= 0.999) return 0;
        const belly = Math.pow(Math.sin(t * Math.PI), 0.72);
        const taper = Math.pow(1 - t, 0.62);
        return L.rDropMax * belly * taper * 1.46;
    };

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 6;
        hexPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.plinthH, 0.008 * S, {
        axis: 'y',
        cornerRadius: 0.022 * S,
        cornerSegments: 2,
        bevelSegments: 2
    }));
    const plinthMesh = markNamedPart(makeMesh('nectar_plinth_hex', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const calyxCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH * 0.65],
        [L.rPlinth * 0.78, L.plinthH * 0.65],
        [L.rCalyxTop * 0.88, L.plinthH + L.calyxH * 0.42],
        [L.rCalyxTop, L.plinthH + L.calyxH],
        [L.rCalyxTop * 0.82, L.plinthH + L.calyxH + 0.004 * S],
        [L.rCalyxTop * 0.56, L.plinthH + L.calyxH * 0.35],
        [0, L.plinthH + L.calyxH * 0.25]
    ], lodSeg(18, 12)));
    animGroup.add(markNamedPart(makeMesh('nectar_calyx_cup', calyxCupGeo, matBrass)));
    calyxCupGeo.dispose();

    const calyxRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCalyxTop * 0.90, L.plinthH + L.calyxH - 0.012 * S],
        [L.rCalyxTop * 1.07, L.plinthH + L.calyxH - 0.004 * S],
        [L.rCalyxTop * 1.07, L.plinthH + L.calyxH + 0.008 * S],
        [L.rCalyxTop * 0.88, L.plinthH + L.calyxH + 0.008 * S]
    ], lodSeg(18, 12)));
    animGroup.add(makeMesh('nectar_calyx_rim', calyxRimGeo, matBrass));
    calyxRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const stud = makeMesh(`nectar_base_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(
            Math.cos(a) * L.rCalyxTop * 1.03,
            L.plinthH + L.calyxH * 0.88,
            Math.sin(a) * L.rCalyxTop * 1.03
        );
        animGroup.add(stud);
    }
    studGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const petalPts = [];
        const petalRadii = [];
        for (let k = 0; k <= 5; k++) {
            const f = k / 5;
            const yWorld = L.plinthH + L.calyxH * 0.65 + f * (L.dropH * 0.34);
            const uDrop = (yWorld - L.dropBaseY) / L.dropH;
            const rSurface = Math.max(L.rCalyxTop * 0.86, evalDropR(uDrop)) + (0.009 + f * 0.010) * S;
            petalPts.push([c * rSurface, yWorld, s * rSurface]);
            petalRadii.push((0.017 - f * 0.010) * S);
        }
        const petalGeo = bakeConvexEdgeHighlight(makeTaperedTube(petalPts, petalRadii, 8, 6, {
            profile: 'strap',
            aspect: 0.42
        }));
        animGroup.add(makeMesh(`nectar_petal_${i + 1}`, petalGeo, matBrass));
        petalGeo.dispose();
    }

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const vinePts = [];
        for (let k = 0; k <= 6; k++) {
            const f = k / 6;
            const a = Math.PI + sgn * (0.18 + f * 0.62);
            const yWorld = L.plinthH + L.calyxH * 0.30 + f * (L.dropH * 0.24);
            const uDrop = (yWorld - L.dropBaseY) / L.dropH;
            const rSurf = Math.max(L.rCalyxTop * 0.94, evalDropR(uDrop)) + 0.011 * S;
            vinePts.push([Math.sin(a) * rSurf, yWorld, Math.cos(a) * rSurf]);
        }
        const vineGeo = makeTaperedTube(vinePts, [0.009 * S, 0.007 * S, 0.004 * S], 10, 6);
        animGroup.add(makeMesh(`nectar_back_vine_${sideTag}`, vineGeo, matBrass));
        vineGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.dropBaseY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    });

    const dewPairs = [[0, 0]];
    const profileSteps = 16;
    for (let i = 1; i < profileSteps; i++) {
        const u = i / profileSteps;
        dewPairs.push([evalDropR(u), u * L.dropH]);
    }
    dewPairs.push([0, L.dropH]);
    const dewGeo = makeLatheProfile(dewPairs, lodSeg(22, 14));
    corePivot.add(markNamedPart(makeMesh('nectar_dew_shell', dewGeo, matDew, false)));
    dewGeo.dispose();

    const coreStartY = 0.014 * S;
    const coreEndY = L.dropH - 0.018 * S;
    const corePairs = [[0, coreStartY]];
    for (let i = 1; i < profileSteps; i++) {
        const f = i / profileSteps;
        const y = coreStartY + f * (coreEndY - coreStartY);
        const u = y / L.dropH;
        const rInner = Math.max(0.003 * S, evalDropR(u) * 0.84);
        corePairs.push([rInner, y]);
    }
    corePairs.push([0, coreEndY]);
    const coreGeo = makeLatheProfile(corePairs, lodSeg(20, 12));
    corePivot.add(markNamedPart(makeMesh('nectar_core_drop', coreGeo, matCore)));
    coreGeo.dispose();

    const pearlGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 1));
    for (const [pi, px, pu, pz, ps] of [
        [1, 0.036, 0.30, 0.032, 1.0],
        [2, -0.038, 0.42, -0.024, 0.85],
        [3, 0.016, 0.56, -0.030, 0.72],
        [4, -0.022, 0.24, 0.034, 0.90]
    ]) {
        const pearl = makeMesh(`nectar_inner_pearl_${pi}`, pearlGeo, matGem, false);
        pearl.position.set(px * S * dropPlumpness, L.dropH * pu, pz * S * dropPlumpness);
        pearl.scale.setScalar(ps);
        corePivot.add(pearl);
    }
    pearlGeo.dispose();

    const crownCollarY = L.dropH * 0.88;
    const rCrown = Math.max(0.014 * S, evalDropR(0.88)) + 0.005 * S;
    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rCrown * 0.75, crownCollarY - 0.008 * S],
        [rCrown * 1.25, crownCollarY],
        [rCrown * 1.15, crownCollarY + 0.014 * S],
        [rCrown * 0.65, crownCollarY + 0.018 * S]
    ], 12));
    corePivot.add(markNamedPart(makeMesh('nectar_crown_collar', crownCollarGeo, matBrass)));
    crownCollarGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const finialMesh = makeMesh('nectar_crown_finial', finialGeo, matGem);
    finialMesh.position.set(0, L.dropH + 0.014 * S, 0);
    finialMesh.scale.set(0.82, 1.38, 0.82);
    corePivot.add(finialMesh);
    finialGeo.dispose();

    const medPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI * 2) / 12;
        medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.010 * S, 0.0025 * S, {
        axis: 'z',
        bevelSegments: 2
    }));
    const medMesh = markNamedPart(makeMesh('nectar_medallion_plate', medGeo, matBrass));
    medMesh.position.set(0, L.plinthH + L.calyxH * 0.56, L.rCalyxTop * 1.04);
    animGroup.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('nectar_crest_decal', medMesh, matCrestDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    if (hasLeafGarnish) {
        const leafAngles = [-0.62, 0.68, 2.75];
        for (let i = 0; i < leafAngles.length; i++) {
            const ang = leafAngles[i] + (rand() - 0.5) * 0.08;
            const leafPts = [
                [0, 0],
                [0.026 * S, 0.032 * S],
                [0.034 * S, 0.072 * S],
                [0.016 * S, 0.106 * S],
                [0, 0.122 * S],
                [-0.016 * S, 0.106 * S],
                [-0.034 * S, 0.072 * S],
                [-0.026 * S, 0.032 * S]
            ];
            const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.008 * S, 0.0025 * S, {
                axis: 'y',
                cornerRadius: 0.006 * S,
                bevelSegments: 2
            }));
            const leaf = makeMesh(`nectar_base_leaf_${i + 1}`, leafGeo, matLeaf);
            const rAnchor = L.rPlinth * 0.72;
            leaf.position.set(Math.sin(ang) * rAnchor, L.plinthH * 0.85, Math.cos(ang) * rAnchor);
            leaf.rotation.set(0.28 + (rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.08);
            animGroup.add(leaf);
            leafGeo.dispose();
        }
    }

    if (hasPollenHalo) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.haloCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });

        const haloPts = [];
        const haloSegs = 28;
        for (let i = 0; i <= haloSegs; i++) {
            const a = (i / haloSegs) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(haloPts, L.rHaloTube, haloSegs, 8, {
            closed: true,
            profile: 'd_trim'
        }));
        const haloMesh = markNamedPart(makeMesh('nectar_halo_ring', haloGeo, matHalo));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const orb = makeMesh(`nectar_pollen_orb_${i + 1}`, orbGeo, matGem);
            orb.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
            orb.rotation.set(0.35, a, 0.25);
            orb.userData.allowFloat = true;
            ringOffset.add(orb);
        }
        orbGeo.dispose();

        const wingPts = [
            [0, 0],
            [0.015 * S, 0.018 * S],
            [0.012 * S, 0.044 * S],
            [0, 0.058 * S],
            [-0.012 * S, 0.044 * S],
            [-0.015 * S, 0.018 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.006 * S, 0.002 * S, {
            axis: 'z',
            bevelSegments: 2
        }));
        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI;
            const wing = makeMesh(`nectar_halo_leaf_${i + 1}`, wingGeo, matBrass);
            wing.position.set(Math.cos(a) * (L.rHalo + 0.008 * S), 0, Math.sin(a) * (L.rHalo + 0.008 * S));
            wing.rotation.set(0, -a + Math.PI * 0.5, -Math.PI * 0.35);
            wing.userData.allowFloat = true;
            ringOffset.add(wing);
        }
        wingGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.dropBaseY + L.dropH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_nectar_drop_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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
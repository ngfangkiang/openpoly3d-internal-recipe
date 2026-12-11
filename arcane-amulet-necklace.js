// Asset: arcane_amulet_necklace | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi RPG relic amulet necklace with faceted spinning core gem,
// circular rune decals, interlocking 3D draped chain loop, rear toggle clasp, and optional filigree wings & halo.

export const meta = {
    id: 'arcane_amulet_necklace',
    name: 'Arcane Amulet Necklace',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_amulet'],
    sceneTags: ['amulet', 'necklace', 'jewelry', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        medallionRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasCrestWings: { type: 'boolean', group: 'structure', default: true },
        hasRuneHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Sovereign Amulet',
            values: { rarity: 'epic', accentColor: '', medallionRatio: 1.0, hasCrestWings: true, hasRuneHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Charm',
            values: { rarity: 'rare', accentColor: '', medallionRatio: 0.8, hasCrestWings: false, hasRuneHalo: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Sovereign Relic',
            values: { rarity: 'legendary', accentColor: '', medallionRatio: 1.25, hasCrestWings: true, hasRuneHalo: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Astral Night',
            values: { rarity: 'epic', accentColor: '#00E5FF', medallionRatio: 1.1, hasCrestWings: true, hasRuneHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Winged Locket',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', medallionRatio: 0.95, hasCrestWings: true, hasRuneHalo: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_spell_ring', 'stylized_treasure_chest', 'royal_signet_brooch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const medallionRatio = clamp(options.medallionRatio, 0.8, 1.25, 1.0);
    const hasCrestWings = options.hasCrestWings !== undefined ? Boolean(options.hasCrestWings) : true;
    const hasRuneHalo = options.hasRuneHalo !== undefined ? Boolean(options.hasRuneHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, medallionRatio, hasCrestWings, hasRuneHalo, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { metal: '#B8C4D0', trim: '#3A414A', velvet: '#243B6B', gem: '#00E5FF', subGem: '#2F6FD6' },
        epic: { metal: '#D4A24C', trim: '#4A3628', velvet: '#4A2454', gem: '#A371F7', subGem: '#FF3B6B' },
        legendary: { metal: '#E6B84C', trim: '#3A2328', velvet: '#6B1D2A', gem: '#FF3B6B', subGem: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rMedBase = 0.088 * S * medallionRatio;
    const wingOuterReach = hasCrestWings ? rMedBase * 1.20 : rMedBase;
    const L = strictLayout({
        S,
        medallionRatio,
        rMedallion: rMedBase,
        medThick: 0.030 * S * medallionRatio,
        rGem: 0.040 * S * medallionRatio,
        rBail: 0.022 * S * medallionRatio,
        rChain: 0.011 * S,
        rBead: 0.016 * S,
        rHaloInner: wingOuterReach + 0.026 * S,
        rHaloOuter: wingOuterReach + 0.038 * S,
        tiltRad: 0.28,
        medY: 0.162 * S * medallionRatio,
        medZ: 0.085 * S,
        chainHalfW: 0.162 * S,
        chainBackZ: -0.185 * S,
        finialDrop: 0.056 * S * medallionRatio
    });

    const matMetal = makeMat('mat_amulet_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_amulet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.72, aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_amulet_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGem = makeMat('mat_amulet_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSubGem = makeMat('mat_amulet_subgem', 'glass_clear', {
        color: pal.subGem, roughness: 0.12, metalness: 0.18,
        emissive: pal.subGem, emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: pal.subGem, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.subGem, nightEmissiveIntensity: 0.85
    });
    const matHalo = makeMat('mat_amulet_halo', 'emissive_core', {
        color: gemHex, roughness: 0.18, metalness: 0.35, aoAxis: 'uniform',
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matFrontRune = makeCanvasDecal('mat_amulet_front_rune', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.026;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFE4A3';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const rx = cx + Math.cos(a) * rad * 0.89;
            const ry = cy + Math.sin(a) * rad * 0.89;
            ctx.beginPath();
            ctx.arc(rx, ry, w * 0.022, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rad * 0.72 : rad * 0.46;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.35,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.75 : 0.10,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.10,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    const matBackSeal = makeCanvasDecal('mat_amulet_back_seal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.43;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const px = cx + Math.cos(a) * rad * 0.74;
            const py = cy + Math.sin(a) * rad * 0.74;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.16)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V·I', cx, cy, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.40 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_amulet_metal) matByName.mat_amulet_metal.color.set(p.metal);
        if (matByName.mat_amulet_trim) matByName.mat_amulet_trim.color.set(p.trim);
        if (matByName.mat_amulet_velvet) matByName.mat_amulet_velvet.color.set(p.velvet);
        if (matByName.mat_amulet_gem) {
            matByName.mat_amulet_gem.color.set(g);
            setDayEmissive(matByName.mat_amulet_gem, g, 0.30);
            setNightEmissive(matByName.mat_amulet_gem, g, 1.45);
        }
        if (matByName.mat_amulet_subgem) {
            matByName.mat_amulet_subgem.color.set(p.subGem);
            setDayEmissive(matByName.mat_amulet_subgem, p.subGem, 0.12);
            setNightEmissive(matByName.mat_amulet_subgem, p.subGem, 0.85);
        }
        if (matByName.mat_amulet_halo) {
            matByName.mat_amulet_halo.color.set(g);
            setDayEmissive(matByName.mat_amulet_halo, g, 0.22);
            setNightEmissive(matByName.mat_amulet_halo, g, 1.35);
        }
        if (matByName.mat_amulet_front_rune) {
            setDayEmissive(matByName.mat_amulet_front_rune, g, 0.10);
            setNightEmissive(matByName.mat_amulet_front_rune, g, 0.75);
        }
    });

    const medallionGroup = makeGroup('amulet_medallion_group');
    medallionGroup.position.set(0, L.medY, L.medZ);
    animGroup.add(medallionGroup);

    const halfT = L.medThick * 0.5;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfT * 0.92],
        [L.rMedallion * 0.78, -halfT * 0.92],
        [L.rMedallion * 0.96, -halfT * 0.65],
        [L.rMedallion, -halfT * 0.18],
        [L.rMedallion, halfT * 0.28],
        [L.rMedallion * 0.92, halfT * 0.86],
        [L.rMedallion * 0.78, halfT * 0.96],
        [L.rMedallion * 0.72, halfT * 0.42],
        [0, halfT * 0.42]
    ], 22));
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = markNamedPart(makeMesh('amulet_bezel_outer', bezelGeo, matMetal));
    medallionGroup.add(bezelMesh);
    bezelGeo.dispose();

    const innerDiskGeo = makeLatheProfile([
        [0, -halfT * 0.30],
        [L.rMedallion * 0.74, -halfT * 0.30],
        [L.rMedallion * 0.74, halfT * 0.52],
        [0, halfT * 0.52]
    ], 20);
    innerDiskGeo.rotateX(Math.PI * 0.5);
    const innerDiskMesh = markNamedPart(makeMesh('amulet_inner_inlay', innerDiskGeo, matTrim));
    medallionGroup.add(innerDiskMesh);
    innerDiskGeo.dispose();

    const backPlateGeo = makeLatheProfile([
        [0, -halfT * 1.10],
        [L.rMedallion * 0.68, -halfT * 1.08],
        [L.rMedallion * 0.76, -halfT * 0.82],
        [0, -halfT * 0.82]
    ], 20);
    backPlateGeo.rotateX(Math.PI * 0.5);
    const backPlateMesh = markNamedPart(makeMesh('amulet_back_plate', backPlateGeo, matVelvet));
    medallionGroup.add(backPlateMesh);
    backPlateGeo.dispose();

    const frontDecalDia = L.rMedallion * 1.32;
    mountSurfaceDecal('amulet_front_rune_decal', innerDiskMesh, matFrontRune, [frontDecalDia, frontDecalDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: medallionGroup
    });

    const backDecalDia = L.rMedallion * 1.18;
    mountSurfaceDecal('amulet_back_seal_decal', backPlateMesh, matBackSeal, [backDecalDia, backDecalDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: medallionGroup
    });

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, halfT * 0.30],
        [L.rGem * 1.18, halfT * 0.30],
        [L.rGem * 1.24, halfT * 0.82],
        [L.rGem * 0.92, halfT * 0.96],
        [0, halfT * 0.68]
    ], 16));
    cupGeo.rotateX(Math.PI * 0.5);
    medallionGroup.add(makeMesh('amulet_core_cup', cupGeo, matMetal));
    cupGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', medallionGroup, [0, 0, halfT * 0.96], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rawGemGeo = new THREE.OctahedronGeometry(L.rGem, 0);
    rawGemGeo.scale(0.88, 1.16, 0.58);
    const gemGeo = makeFaceted(rawGemGeo);
    const coreGemMesh = markNamedPart(makeMesh('amulet_core_gem', gemGeo, matGem, false));
    corePivot.add(coreGemMesh);
    gemGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const p0 = [c * L.rGem * 1.18, s * L.rGem * 1.18, halfT * 0.52];
        const p1 = [c * L.rGem * 1.06, s * L.rGem * 1.06, halfT * 1.28];
        const p2 = [c * L.rGem * 0.72, s * L.rGem * 0.72, halfT * 1.56];
        const prongGeo = makeTaperedTube([p0, p1, p2], [0.008 * S, 0.0065 * S, 0.004 * S], 8, 6);
        medallionGroup.add(makeMesh(`amulet_gem_prong_${i + 1}`, prongGeo, matMetal));
        prongGeo.dispose();
    }

    const studGeo = new THREE.SphereGeometry(0.0075 * S * medallionRatio, 8, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const stud = makeMesh(`amulet_bezel_stud_${i + 1}`, studGeo, i % 2 === 0 ? matSubGem : matMetal);
        stud.position.set(Math.cos(a) * L.rMedallion * 0.86, Math.sin(a) * L.rMedallion * 0.86, halfT * 0.86);
        medallionGroup.add(stud);
    }
    studGeo.dispose();

    const bailCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.036 * S * medallionRatio, 0.030 * S * medallionRatio, L.medThick * 0.94, 0.008 * S, 2, 2.5, 0.85
    ));
    const bailCollar = markNamedPart(makeMesh('amulet_bail_collar', bailCollarGeo, matMetal));
    bailCollar.position.set(0, L.rMedallion + 0.006 * S * medallionRatio, 0);
    medallionGroup.add(bailCollar);
    bailCollarGeo.dispose();

    const bailPts = [];
    for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        bailPts.push([0, L.rMedallion + 0.028 * S * medallionRatio + Math.sin(a) * L.rBail, Math.cos(a) * L.rBail * 0.82]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0085 * S * medallionRatio, 16, 8, { closed: true });
    medallionGroup.add(markNamedPart(makeMesh('amulet_bail_ring', bailGeo, matMetal)));
    bailGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.rMedallion - L.finialDrop],
        [0.012 * S * medallionRatio, -L.rMedallion - L.finialDrop],
        [0.022 * S * medallionRatio, -L.rMedallion - L.finialDrop * 0.45],
        [0.015 * S * medallionRatio, -L.rMedallion - 0.004 * S],
        [0.026 * S * medallionRatio, -L.rMedallion + 0.012 * S],
        [0, -L.rMedallion + 0.012 * S]
    ], 12));
    medallionGroup.add(markNamedPart(makeMesh('amulet_bottom_finial', finialGeo, matMetal)));
    finialGeo.dispose();

    if (hasCrestWings) {
        const wingPts2D = [
            [0.00, -0.034 * S * medallionRatio],
            [0.030 * S * medallionRatio, -0.026 * S * medallionRatio],
            [0.056 * S * medallionRatio, 0.006 * S * medallionRatio],
            [0.048 * S * medallionRatio, 0.044 * S * medallionRatio],
            [0.020 * S * medallionRatio, 0.038 * S * medallionRatio],
            [0.00, 0.022 * S * medallionRatio]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts2D, 0.014 * S * medallionRatio, 0.004 * S, {
            axis: 'z', bevelSegments: 2, cornerRadius: 0.006 * S
        }));
        const subGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S * medallionRatio, 0));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const wMesh = markNamedPart(makeMesh(`amulet_crest_wing_${side}`, wingGeo, matMetal));
            wMesh.position.set(sgn * (L.rMedallion - 0.014 * S * medallionRatio), 0.004 * S, -0.004 * S);
            if (sgn < 0) wMesh.rotation.y = Math.PI;
            medallionGroup.add(wMesh);

            const sg = makeMesh(`amulet_wing_gem_${side}`, subGemGeo, matSubGem, false);
            sg.position.set(sgn * (L.rMedallion + 0.014 * S * medallionRatio), 0.006 * S, halfT * 0.42);
            sg.scale.set(0.85, 1.15, 0.65);
            medallionGroup.add(sg);
        }
        wingGeo.dispose();
        subGemGeo.dispose();

        const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.rMedallion + 0.018 * S * medallionRatio],
            [0.016 * S * medallionRatio, L.rMedallion + 0.024 * S * medallionRatio],
            [0.011 * S * medallionRatio, L.rMedallion + 0.054 * S * medallionRatio],
            [0, L.rMedallion + 0.064 * S * medallionRatio]
        ], 10));
        const crownMesh = makeMesh('amulet_crown_spire', crownGeo, matMetal);
        crownMesh.position.set(0, 0, halfT * 0.42);
        medallionGroup.add(crownMesh);
        crownGeo.dispose();
    }

    if (hasRuneHalo) {
        const haloPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', medallionGroup, [0, 0, halfT * 0.56], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloPts = [];
        const rHaloMid = (L.rHaloInner + L.rHaloOuter) * 0.5;
        for (let i = 0; i <= 28; i++) {
            const a = (i / 28) * Math.PI * 2;
            haloPts.push([Math.cos(a) * rHaloMid, Math.sin(a) * rHaloMid, 0]);
        }
        const haloGeo = makeTaperedTube(haloPts, (L.rHaloOuter - L.rHaloInner) * 0.42, 28, 8, { closed: true, profile: 'strap', aspect: 0.55 });
        const haloMesh = makeMesh('amulet_rune_halo_ring', haloGeo, matHalo, false);
        haloMesh.userData.allowFloat = true;
        haloPivot.add(haloMesh);
        haloGeo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S * medallionRatio, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5) * Math.PI;
            const nMesh = makeMesh(`amulet_halo_node_${i + 1}`, nodeGeo, matGem, false);
            nMesh.position.set(Math.cos(a) * rHaloMid, Math.sin(a) * rHaloMid, 0);
            nMesh.userData.allowFloat = true;
            haloPivot.add(nMesh);
        }
        nodeGeo.dispose();
    }

    medallionGroup.rotation.x = -L.tiltRad;

    const bailLocalY = L.rMedallion + 0.028 * S * medallionRatio;
    const bailWorldY = L.medY + bailLocalY * Math.cos(L.tiltRad);
    const bailWorldZ = L.medZ - bailLocalY * Math.sin(L.tiltRad);
    const chainBotY = 0.020 * S;

    const evalChainPoint = (u) => {
        const theta = u * Math.PI * 2;
        const backMix = 0.5 * (1 - Math.cos(theta));
        const smoothBack = backMix * backMix * (3 - 2 * backMix);
        const x = Math.sin(theta) * L.chainHalfW * (0.86 + 0.18 * Math.sin(backMix * Math.PI));
        const y = bailWorldY * (1 - smoothBack) + chainBotY * smoothBack + 0.028 * S * Math.sin(backMix * Math.PI);
        const z = bailWorldZ * (1 - smoothBack) + L.chainBackZ * smoothBack;
        return [x, y, z];
    };

    const chainPts = [];
    for (let i = 0; i <= 32; i++) chainPts.push(evalChainPoint(i / 32));
    const cordGeo = makeTaperedTube(chainPts, L.rChain * 0.72, 36, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('amulet_chain_cord', cordGeo, matVelvet)));
    cordGeo.dispose();

    const linkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBead * 1.45, L.rBead * 1.05, L.rBead * 1.05, L.rBead * 0.34, 2, 2.5));
    const spacerGeo = new THREE.SphereGeometry(L.rChain * 1.05, 8, 6);
    const linkCount = 12;
    const pCurr = new THREE.Vector3();
    const pNext = new THREE.Vector3();
    const tangent = new THREE.Vector3();
    const xAxis = new THREE.Vector3(1, 0, 0);
    for (let i = 1; i < linkCount; i++) {
        if (i === linkCount / 2) continue;
        const u = i / linkCount;
        const pt = evalChainPoint(u);
        const ptN = evalChainPoint((u + 0.015) % 1);
        pCurr.set(pt[0], pt[1], pt[2]);
        pNext.set(ptN[0], ptN[1], ptN[2]);
        tangent.subVectors(pNext, pCurr).normalize();

        const link = makeMesh(`amulet_chain_link_${i}`, linkGeo, i % 2 === 0 ? matTrim : matMetal);
        link.position.copy(pCurr);
        link.quaternion.setFromUnitVectors(xAxis, tangent);
        animGroup.add(link);

        const uMid = (i - 0.5) / linkCount;
        const pm = evalChainPoint(uMid);
        const sp = makeMesh(`amulet_chain_bead_${i}`, spacerGeo, matMetal);
        sp.position.set(pm[0], pm[1], pm[2]);
        animGroup.add(sp);
    }
    linkGeo.dispose();
    spacerGeo.dispose();

    const claspPos = evalChainPoint(0.5);
    const claspBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.026 * S, 0.030 * S, 0.008 * S, 2, 2.5));
    const claspBody = markNamedPart(makeMesh('amulet_rear_clasp_body', claspBodyGeo, matMetal));
    claspBody.position.set(claspPos[0], claspPos[1], claspPos[2]);
    animGroup.add(claspBody);
    claspBodyGeo.dispose();

    const claspBarGeo = makeTaperedTube(
        [[-0.036 * S, 0, -0.014 * S], [0.036 * S, 0, -0.014 * S]],
        [0.006 * S, 0.006 * S], 8, 6
    );
    const claspBar = makeMesh('amulet_rear_clasp_toggle', claspBarGeo, matTrim);
    claspBar.position.set(claspPos[0], claspPos[1], claspPos[2]);
    animGroup.add(claspBar);
    claspBarGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.medY, L.medZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_amulet_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
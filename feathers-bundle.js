// Asset: feathers_bundle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Fanned vinyl-chibi fletching feather sheaf bound in stitched leather straps, brass buckle, wax-sealed tag, and arcane charm.
export const meta = {
    id: 'feathers_bundle',
    name: 'Feathers Bundle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material'],
    sceneTags: ['feathers', 'bundle', 'fletching', 'crafting', 'loot', 'pickup', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        plumageType: { type: 'select', group: 'style', default: 'ranger_hawk', options: ['ranger_hawk', 'snow_owl', 'phoenix_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        featherCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 13, step: 2 },
        hasFletchingTag: { type: 'boolean', group: 'structure', default: true },
        bundleSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Hawk Sheaf', values: { plumageType: 'ranger_hawk', accentColor: '', featherCount: 9, hasFletchingTag: true, bundleSpread: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Owl Plumes', values: { plumageType: 'snow_owl', accentColor: '', featherCount: 7, hasFletchingTag: false, bundleSpread: 0.8, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Phoenix Sheaf', values: { plumageType: 'phoenix_gold', accentColor: '', featherCount: 13, hasFletchingTag: true, bundleSpread: 1.25, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Luminous Rune Plumes', values: { plumageType: 'phoenix_gold', accentColor: '#00E5FF', featherCount: 11, hasFletchingTag: true, bundleSpread: 1.05, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Crimson Plumes', values: { plumageType: 'snow_owl', accentColor: '#FF3B6B', featherCount: 9, hasFletchingTag: false, bundleSpread: 1.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hunting_bow_quiver', 'ranger_leather_pouch', 'fletching_arrow_bundle', 'artisan_crafting_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        makeTaperedTube, makeFeatherGeo, makeFaceted, makeStrutBetween,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, mountPivotAtLocal,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const plumageType = pick(options.plumageType, ['ranger_hawk', 'snow_owl', 'phoenix_gold'], 'ranger_hawk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const featherCount = clampInt(options.featherCount, 7, 13, 9);
    const hasFletchingTag = options.hasFletchingTag !== undefined ? Boolean(options.hasFletchingTag) : true;
    const bundleSpread = clamp(options.bundleSpread, 0.75, 1.3, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ plumageType, accentColor, featherCount, hasFletchingTag, bundleSpread, nightMode, scale: S });

    const rarityMap = { ranger_hawk: 'uncommon', snow_owl: 'rare', phoenix_gold: 'legendary' };
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[plumageType] || 'rare', hostRoleTrack: 'ranger_assassin'
    });

    const PALETTES = {
        ranger_hawk: { primary: '#9C6B3F', secondary: '#E8D8BE', tip: '#3B8C5A', leather: '#5A3A22', strap: '#3F2716', hardware: '#D4A24C', glow: '#38E58C' },
        snow_owl: { primary: '#EEF5FB', secondary: '#C9D6E4', tip: '#525964', leather: '#4B5565', strap: '#2E3440', hardware: '#B8C4D0', glow: '#00E5FF' },
        phoenix_gold: { primary: '#C93B4B', secondary: '#F28C28', tip: '#FFD166', leather: '#5E2B25', strap: '#3D1916', hardware: '#E6B84C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[plumageType] || PALETTES.ranger_hawk;
    const glowHex = resolveHex(accentColor, pal.glow);
    const tipHex = resolveHex(accentColor, pal.tip);

    const L = strictLayout({
        S,
        featherCount,
        hasFletchingTag,
        bundleSpread,
        wrapH: 0.145 * S,
        rWrapBot: 0.068 * S,
        rWrapMid: 0.056 * S,
        rWrapTop: 0.072 * S,
        wrapMidY: 0.074 * S,
        strapUpperY: 0.112 * S,
        strapLowerY: 0.036 * S,
        featherLenHero: 0.34 * S,
        featherLenMid: 0.28 * S,
        featherLenFront: 0.21 * S,
        totalH: 0.44 * S
    });

    const matFeatherPrimary = makeMat('mat_feather_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matFeatherSecondary = makeMat('mat_feather_secondary', 'cloth_accent', {
        color: pal.secondary, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matFeatherTip = makeMat('mat_feather_tip', 'cloth_accent', {
        color: tipHex, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matQuill = makeMat('mat_quill_bone', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.44, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matLeatherWrap = makeMat('mat_leather_wrap', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matLeatherStrap = makeMat('mat_leather_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.68, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTwine = makeMat('mat_twine_cord', 'wood_natural', {
        color: '#C7A97B', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matParchment = makeMat('mat_parchment_tag', 'wood_natural', {
        color: '#F3E5C8', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWaxSeal = makeMat('mat_wax_seal', 'cloth_accent', {
        color: '#B82E3A', roughness: 0.22, metalness: 0.04
    });
    const matRuneGem = makeMat('mat_rune_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const tagDecalMat = makeCanvasDecal('decal_fletching_tag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#5A3A22';
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.62);
        ctx.quadraticCurveTo(w * 0.48, h * 0.22, w * 0.74, h * 0.26);
        ctx.quadraticCurveTo(w * 0.60, h * 0.54, w * 0.30, h * 0.62);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.65);
        ctx.lineTo(w * 0.70, h * 0.29);
        ctx.stroke();
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('GRADE A', w * 0.5, h * 0.84, w * 0.74);
    }, { size: 256, roughness: 0.84, metalness: 0.0 });

    const waxDecalMat = makeCanvasDecal('decal_wax_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C678';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2C678';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.64, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.36, h * 0.5);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.plumageType] || PALETTES.ranger_hawk;
        const g = rHex(applied.accentColor, p.glow);
        const t = rHex(applied.accentColor, p.tip);
        if (matByName.mat_feather_primary) matByName.mat_feather_primary.color.set(p.primary);
        if (matByName.mat_feather_secondary) matByName.mat_feather_secondary.color.set(p.secondary);
        if (matByName.mat_feather_tip) matByName.mat_feather_tip.color.set(t);
        if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.strap);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_rune_gem) {
            matByName.mat_rune_gem.color.set(g);
            setDayEmissive(matByName.mat_rune_gem, g, 0.28);
            setNightEmissive(matByName.mat_rune_gem, g, 1.55);
        }
    });

    const evalWrapR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.wrapH));
        const pinch = Math.sin(u * Math.PI);
        const base = L.rWrapBot + (L.rWrapTop - L.rWrapBot) * u;
        return base - (base - L.rWrapMid) * pinch * 0.75;
    };

    const wrapProfile = [[0, 0], [L.rWrapBot * 0.94, 0]];
    for (let i = 0; i <= 8; i++) {
        const y = (i / 8) * L.wrapH;
        wrapProfile.push([evalWrapR(y), y]);
    }
    wrapProfile.push([L.rWrapTop * 0.80, L.wrapH + 0.004 * S], [L.rWrapTop * 0.74, L.wrapH * 0.86], [0, L.wrapH * 0.86]);
    const wrapGeo = makeLatheProfile(wrapProfile, 20);
    animGroup.add(markNamedPart(makeMesh('bundle_leather_wrap', wrapGeo, matLeatherWrap)));
    wrapGeo.dispose();

    const baseCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rWrapBot * 1.05, 0], [L.rWrapBot * 1.07, 0.016 * S],
        [L.rWrapBot * 0.96, 0.022 * S], [0, 0.014 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('bundle_base_cap', baseCapGeo, matLeatherStrap)));
    baseCapGeo.dispose();

    for (const [sTag, sy] of [['lower', L.strapLowerY], ['upper', L.strapUpperY]]) {
        const rS = evalWrapR(sy);
        const strapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rS * 0.96, sy - 0.014 * S], [rS + 0.009 * S, sy - 0.012 * S],
            [rS + 0.011 * S, sy], [rS + 0.009 * S, sy + 0.012 * S], [rS * 0.96, sy + 0.014 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh(`bundle_strap_${sTag}`, strapGeo, matLeatherStrap)));
        strapGeo.dispose();
    }

    const rFrontMid = evalWrapR(L.wrapMidY);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.014 * S, 0.005 * S, 2, 2.4));
    const buckle = markNamedPart(makeMesh('bundle_brass_buckle', buckleGeo, matHardware));
    buckle.position.set(0, L.wrapMidY, rFrontMid + 0.008 * S);
    animGroup.add(buckle);
    buckleGeo.dispose();

    const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.3));
    const keeper = makeMesh('bundle_buckle_keeper', keeperGeo, matHardware);
    keeper.position.set(0, L.strapUpperY, evalWrapR(L.strapUpperY) + 0.009 * S);
    animGroup.add(keeper);
    keeperGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.wrapMidY, rFrontMid + 0.018 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const gemMesh = markNamedPart(makeMesh('bundle_rune_gem', gemGeo, matRuneGem));
    gemMesh.scale.set(0.95, 1.15, 0.55);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rR = evalWrapR(L.strapUpperY) + 0.009 * S;
        const riv = makeMesh(`bundle_brass_rivet_${i + 1}`, rivetGeo, matHardware);
        riv.position.set(Math.sin(ang) * rR, L.strapUpperY, Math.cos(ang) * rR);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const rBackU = evalWrapR(L.strapUpperY) + 0.004 * S;
    const rBackL = evalWrapR(L.strapLowerY) + 0.004 * S;
    for (const [li, x0, y0, z0, x1, y1, z1] of [
        [1, -0.020 * S, L.strapLowerY + 0.012 * S, -rBackL, 0.020 * S, L.wrapMidY, -evalWrapR(L.wrapMidY) - 0.004 * S],
        [2, 0.020 * S, L.strapLowerY + 0.012 * S, -rBackL, -0.020 * S, L.wrapMidY, -evalWrapR(L.wrapMidY) - 0.004 * S],
        [3, -0.020 * S, L.wrapMidY, -evalWrapR(L.wrapMidY) - 0.004 * S, 0.020 * S, L.strapUpperY - 0.012 * S, -rBackU],
        [4, 0.020 * S, L.wrapMidY, -evalWrapR(L.wrapMidY) - 0.004 * S, -0.020 * S, L.strapUpperY - 0.012 * S, -rBackU]
    ]) {
        makeStrutBetween(`bundle_back_lace_${li}`, [x0, y0, z0], [x1, y1, z1], 0.0042 * S, matTwine, { embed: 0.006 * S, radialSeg: 6, parent: animGroup });
    }

    const backLoopPts = [];
    for (let k = 0; k <= 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        backLoopPts.push([Math.cos(a) * 0.018 * S, L.strapUpperY - 0.004 * S + Math.sin(a) * 0.016 * S, -rBackU - 0.012 * S]);
    }
    const backLoopGeo = makeTaperedTube(backLoopPts, 0.0045 * S, 12, 6, { closed: true });
    animGroup.add(makeMesh('bundle_back_dring', backLoopGeo, matHardware));
    backLoopGeo.dispose();

    const styleKind = plumageType === 'phoenix_gold' ? 'plume_phoenix' : 'avian_organic';
    const heroCount = Math.max(3, Math.floor(L.featherCount * 0.35));
    const midCount = Math.max(3, Math.floor(L.featherCount * 0.45));
    const frontCount = Math.max(1, L.featherCount - heroCount - midCount);

    const spawnFeather = (idx, tier, az, tilt, len, width, matVane, rollDeg, sideTag) => {
        const rSeat = L.rWrapTop * (tier === 'hero' ? 0.24 : tier === 'mid' ? 0.44 : 0.56);
        const ySeat = L.wrapH * 0.86;
        const sx = Math.sin(az) * rSeat;
        const sz = Math.cos(az) * rSeat;

        const dirX = Math.sin(tilt) * Math.sin(az);
        const dirY = Math.cos(tilt);
        const dirZ = Math.sin(tilt) * Math.cos(az);

        const quillStart = [sx * 0.55, L.wrapH * 0.32, sz * 0.55];
        const quillMid = [sx + dirX * len * 0.06, ySeat + dirY * len * 0.06, sz + dirZ * len * 0.06];
        const quillTip = [sx + dirX * len * 0.26, ySeat + dirY * len * 0.26, sz + dirZ * len * 0.26];
        const quillGeo = makeTaperedTube([quillStart, quillMid, quillTip], [0.0065 * S, 0.0055 * S, 0.0032 * S], 8, 6);
        animGroup.add(makeMesh(`feather_quill_${idx}`, quillGeo, matQuill));
        quillGeo.dispose();

        const fGeo = makeFeatherGeo(len, width, 0.0075 * S, {
            segL: 6, ringPts: 6, droop: 0.14 + rand() * 0.08,
            curveX: (sideTag === 'l' ? 0.06 : -0.06) + (rand() - 0.5) * 0.04,
            side: sideTag, asymmetry: 0.30, tipSharpness: 0.42, style: styleKind
        });
        const fMesh = makeMesh(`feather_plume_${idx}`, fGeo, matVane);
        if (idx <= 3) markNamedPart(fMesh);
        fMesh.rotation.order = 'YXZ';
        fMesh.rotation.set(-Math.PI * 0.5 + tilt, az, (rollDeg * Math.PI) / 180);
        fMesh.position.set(sx + dirX * 0.02 * S, ySeat + dirY * 0.02 * S, sz + dirZ * 0.02 * S);
        animGroup.add(fMesh);
        fGeo.dispose();
    };

    let fIdx = 1;
    for (let i = 0; i < heroCount; i++) {
        const frac = heroCount > 1 ? i / (heroCount - 1) - 0.5 : 0;
        const az = Math.PI + frac * 1.35 * L.bundleSpread + (rand() - 0.5) * 0.08;
        const tilt = (0.14 + Math.abs(frac) * 0.20) * L.bundleSpread;
        const isHeroCenter = i === Math.floor(heroCount * 0.5);
        const len = L.featherLenHero * (isHeroCenter ? 1.08 : 0.96 - Math.abs(frac) * 0.08);
        const matV = isHeroCenter ? matFeatherTip : matFeatherPrimary;
        spawnFeather(fIdx++, 'hero', az, tilt, len, 0.072 * S, matV, (rand() - 0.5) * 14, i % 2 === 0 ? 'l' : 'r');
    }

    for (let i = 0; i < midCount; i++) {
        const az = ((i + 0.35) / midCount) * Math.PI * 2 + (rand() - 0.5) * 0.12;
        const tilt = (0.30 + (i % 2) * 0.08) * L.bundleSpread;
        const len = L.featherLenMid * (0.94 + rand() * 0.12);
        const matV = i % 2 === 0 ? matFeatherPrimary : matFeatherSecondary;
        spawnFeather(fIdx++, 'mid', az, tilt, len, 0.062 * S, matV, (rand() - 0.5) * 18, i % 2 === 0 ? 'r' : 'l');
    }

    for (let i = 0; i < frontCount; i++) {
        const frac = frontCount > 1 ? i / (frontCount - 1) - 0.5 : 0.18;
        const az = frac * 1.15 * L.bundleSpread + 0.12;
        const tilt = (0.46 + Math.abs(frac) * 0.12) * L.bundleSpread;
        const len = L.featherLenFront * (0.92 + rand() * 0.14);
        const matV = i === 0 ? matFeatherTip : matFeatherSecondary;
        spawnFeather(fIdx++, 'front', az, tilt, len, 0.052 * S, matV, (rand() - 0.5) * 20, i % 2 === 0 ? 'l' : 'r');
    }

    if (L.hasFletchingTag) {
        const twineGeo = wrapRibbonOnSurface(
            (y) => evalWrapR(y) + 0.008 * S,
            L.strapUpperY - 0.018 * S, L.strapUpperY + 0.018 * S,
            { turns: 2.5, samples: 40, thickness: 0.005 * S, width: 0.007 * S, embed: 0.002 * S, profile: 'round' }
        );
        animGroup.add(markNamedPart(makeMesh('bundle_twine_wrap', twineGeo, matTwine)));
        twineGeo.dispose();

        const tagAz = 0.58;
        const tagR = Math.max(L.rWrapBot, L.rWrapTop) + 0.018 * S;
        const tagPos = [Math.sin(tagAz) * tagR, L.wrapMidY - 0.008 * S, Math.cos(tagAz) * tagR];

        makeStrutBetween(
            'bundle_tag_cord',
            [Math.sin(tagAz) * (evalWrapR(L.strapUpperY) + 0.005 * S), L.strapUpperY, Math.cos(tagAz) * (evalWrapR(L.strapUpperY) + 0.005 * S)],
            [tagPos[0], tagPos[1] + 0.026 * S, tagPos[2]],
            0.0032 * S, matTwine, { embed: 0.005 * S, radialSeg: 6, parent: animGroup }
        );

        const tagGeo = makeRoundedBox(0.054 * S, 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('bundle_fletching_tag', tagGeo, matParchment));
        tagMesh.position.set(tagPos[0], tagPos[1], tagPos[2]);
        tagMesh.rotation.set(-0.08, tagAz, -0.10);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('bundle_tag_label', tagMesh, tagDecalMat, [0.044 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const sealGeo = makeLatheProfile([
            [0, -0.004 * S], [0.017 * S, -0.004 * S], [0.019 * S, 0.002 * S],
            [0.015 * S, 0.006 * S], [0, 0.006 * S]
        ], 12);
        const sealMesh = markNamedPart(makeMesh('bundle_wax_seal', sealGeo, matWaxSeal));
        sealMesh.rotation.set(Math.PI * 0.5, 0, 0);
        sealMesh.position.set(
            Math.sin(-0.46) * (evalWrapR(L.strapLowerY) + 0.012 * S),
            L.strapLowerY + 0.004 * S,
            Math.cos(-0.46) * (evalWrapR(L.strapLowerY) + 0.012 * S)
        );
        sealMesh.rotation.y = -0.46;
        animGroup.add(sealMesh);
        sealGeo.dispose();

        mountSurfaceDecal('bundle_wax_emblem', sealMesh, waxDecalMat, [0.024 * S, 0.024 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_feathers_bundle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
// Asset: enchanted_ruby_ring | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center
// Primary: cathedral signet shank + faceted dual-layer ruby crown; Secondary: filigree gallery & enamel inlays; Tertiary: arcane crest decals & halo.

export const meta = {
    id: 'enchanted_ruby_ring',
    name: 'Enchanted Ruby Ring',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'wearable_relic'],
    sceneTags: ['ring', 'ruby', 'enchanted', 'jewelry', 'relic', 'loot', 'pickup', 'magic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bandThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        gemScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 },
        hasArcaneHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Ruby Signet', values: { rarity: 'legendary', accentColor: '', bandThickness: 1.0, gemScale: 1.0, hasArcaneHalo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Band', values: { rarity: 'rare', accentColor: '', bandThickness: 0.80, gemScale: 0.82, hasArcaneHalo: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Sovereign Relic Ring', values: { rarity: 'legendary', accentColor: '', bandThickness: 1.24, gemScale: 1.26, hasArcaneHalo: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Awakened Bloodstone', values: { rarity: 'epic', accentColor: '#FF2A5F', bandThickness: 1.05, gemScale: 1.08, hasArcaneHalo: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Unbound Crimson Signet', values: { rarity: 'epic', accentColor: '#C81D4E', bandThickness: 1.15, gemScale: 0.92, hasArcaneHalo: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_sapphire_amulet', 'stylized_treasure_chest', 'gilded_signet_casket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bandThickness = clamp(options.bandThickness, 0.78, 1.28, 1.0);
    const gemScale = clamp(options.gemScale, 0.8, 1.3, 1.0);
    const hasArcaneHalo = options.hasArcaneHalo !== undefined ? Boolean(options.hasArcaneHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bandThickness, gemScale, hasArcaneHalo, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gold: '#C0CAD6', trim: '#6B778A', enamel: '#4C2B54', ruby: '#E02854', halo: '#FF6B8B' },
        epic: { gold: '#D8A94E', trim: '#8F642B', enamel: '#5E1B36', ruby: '#F21D4C', halo: '#FF4D79' },
        legendary: { gold: '#E5B952', trim: '#9B6528', enamel: '#4F1629', ruby: '#FF1F4B', halo: '#FF7A3D' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const rubyHex = resolveHex(accentColor, pal.ruby);
    const haloHex = resolveHex(accentColor, pal.halo);

    const rInner = 0.094 * S;
    const bandRadialW = 0.044 * S * bandThickness;
    const rOuter = rInner + bandRadialW;
    const bandDepth = 0.078 * S * (0.85 + 0.15 * bandThickness);
    const ringCenterY = rOuter * 0.96;
    const galleryBaseY = ringCenterY + rOuter - 0.014 * S;
    const galleryH = 0.050 * S * (0.9 + 0.1 * gemScale);
    const rGem = 0.068 * S * gemScale;
    const gemH = 0.096 * S * gemScale;
    const gemCenterY = galleryBaseY + galleryH + gemH * 0.16;
    const gemTopY = gemCenterY + gemH * 0.48;
    const ringMidY = gemTopY * 0.50;
    const maxBodyR = Math.max(gemTopY * 0.50, rOuter + 0.018 * S);

    const L = strictLayout({
        S,
        rInner,
        bandRadialW,
        rOuter,
        bandDepth,
        ringCenterY,
        galleryBaseY,
        galleryH,
        rGem,
        gemH,
        gemCenterY,
        gemTopY,
        ringMidY,
        maxBodyR,
        rHaloInner: maxBodyR + 0.032 * S,
        rMedallion: 0.024 * S * (0.9 + 0.1 * bandThickness),
        rSideGem: 0.016 * S * gemScale,
        rStud: 0.0085 * S
    });

    const matGold = makeMat('mat_ring_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ring_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.78
    });
    const matEnamel = makeMat('mat_ring_enamel', 'cloth_accent', {
        color: pal.enamel, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matRubyCore = makeMat('mat_ruby_core', 'emissive_core', {
        color: rubyHex, roughness: 0.14, metalness: 0.08,
        emissive: rubyHex, emissiveIntensity: nightMode ? 1.50 : 0.45,
        dayEmissive: rubyHex, dayEmissiveIntensity: 0.45,
        nightEmissive: rubyHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matRubyOuter = makeMat('mat_ruby_outer', 'glass_clear', {
        color: rubyHex, roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.64, side: THREE.FrontSide, depthWrite: false,
        clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matAccentGem = makeMat('mat_accent_gem', 'emissive_core', {
        color: rubyHex, roughness: 0.12, metalness: 0.12,
        emissive: rubyHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: rubyHex, dayEmissiveIntensity: 0.28,
        nightEmissive: rubyHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    const matArcaneHalo = makeMat('mat_arcane_halo', 'emissive_core', {
        color: haloHex, roughness: 0.18, metalness: 0.10, aoAxis: 'radial_y',
        emissive: haloHex, emissiveIntensity: nightMode ? 1.40 : 0.50,
        dayEmissive: haloHex, dayEmissiveIntensity: 0.50,
        nightEmissive: haloHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_ring_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = pal.enamel;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = rubyHex;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.64 : r * 0.26;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        roughness: 0.34, metalness: 0.30,
        dayEmissive: rubyHex, dayEmissiveIntensity: 0.20,
        nightEmissive: rubyHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const rCol = rHex(applied.accentColor, p.ruby);
        const hCol = rHex(applied.accentColor, p.halo);
        if (matByName.mat_ring_gold) matByName.mat_ring_gold.color.set(p.gold);
        if (matByName.mat_ring_trim) matByName.mat_ring_trim.color.set(p.trim);
        if (matByName.mat_ring_enamel) matByName.mat_ring_enamel.color.set(p.enamel);
        if (matByName.mat_ruby_outer) matByName.mat_ruby_outer.color.set(rCol);
        if (matByName.mat_ruby_core) {
            matByName.mat_ruby_core.color.set(rCol);
            setDayEmissive(matByName.mat_ruby_core, rCol, 0.45);
            setNightEmissive(matByName.mat_ruby_core, rCol, 1.50);
        }
        if (matByName.mat_accent_gem) {
            matByName.mat_accent_gem.color.set(rCol);
            setDayEmissive(matByName.mat_accent_gem, rCol, 0.28);
            setNightEmissive(matByName.mat_accent_gem, rCol, 1.15);
        }
        if (matByName.mat_arcane_halo) {
            matByName.mat_arcane_halo.color.set(hCol);
            setDayEmissive(matByName.mat_arcane_halo, hCol, 0.50);
            setNightEmissive(matByName.mat_arcane_halo, hCol, 1.40);
        }
        if (matByName.mat_ring_crest_decal) {
            setDayEmissive(matByName.mat_ring_crest_decal, rCol, 0.20);
            setNightEmissive(matByName.mat_ring_crest_decal, rCol, 0.95);
        }
    });

    // 1. Primary Cathedral Signet Shank (flattened bottom rest pad + flared upper shoulders)
    const segRing = lodSeg(32, 18);
    const outerPts = [];
    const innerPts = [];
    for (let i = 0; i < segRing; i++) {
        const ang = (i / segRing) * Math.PI * 2;
        const c = Math.cos(ang), s = Math.sin(ang);
        const shoulderBoost = Math.max(0, s) * 0.016 * S * bandThickness;
        const rCur = L.rOuter + shoulderBoost;
        let py = s * rCur;
        if (py < -L.ringCenterY) py = -L.ringCenterY;
        outerPts.push([c * rCur, py]);
        innerPts.push([c * L.rInner, s * L.rInner]);
    }
    const shankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.bandDepth, 0.012 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true, holes: [innerPts]
    }));
    const shankMesh = markNamedPart(makeMesh('ring_shank_main', shankGeo, matGold));
    shankMesh.position.set(0, L.ringCenterY, 0);
    animGroup.add(shankMesh);
    shankGeo.dispose();

    // Inner comfort-fit dark-gold liner ring
    const linerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner - 0.004 * S, -L.bandDepth * 0.54],
        [L.rInner + 0.008 * S, -L.bandDepth * 0.54],
        [L.rInner + 0.008 * S, L.bandDepth * 0.54],
        [L.rInner - 0.004 * S, L.bandDepth * 0.54],
        [L.rInner - 0.008 * S, L.bandDepth * 0.34],
        [L.rInner - 0.008 * S, -L.bandDepth * 0.34],
        [L.rInner - 0.004 * S, -L.bandDepth * 0.54]
    ], lodSeg(24, 14)));
    const linerMesh = markNamedPart(makeMesh('ring_inner_liner', linerGeo, matTrim));
    linerMesh.rotation.x = Math.PI * 0.5;
    linerMesh.position.set(0, L.ringCenterY, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    // Front & Back stepped milgrain edge rails
    const railPts = [];
    for (let i = 0; i < 24; i++) {
        const ang = (i / 24) * Math.PI * 2;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rRail = L.rInner + L.bandRadialW * 0.62 + Math.max(0, s) * 0.010 * S;
        const py = Math.max(-L.ringCenterY + 0.012 * S, s * rRail);
        railPts.push([c * rRail, py, 0]);
    }
    const railGeo = bakeConvexEdgeHighlight(makeTaperedTube(railPts, 0.0075 * S, 24, 8, { closed: true, profile: 'round' }));
    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const railMesh = makeMesh(`ring_rail_${tag}`, railGeo, matTrim);
        railMesh.position.set(0, L.ringCenterY, zSign * (L.bandDepth * 0.5 + 0.007 * S));
        animGroup.add(railMesh);
    }
    railGeo.dispose();

    // 2. Shoulder Cloisonne Enamel Inlays, Accent Rubies & Rivet Studs
    const enamelGeo = makeRoundedBox(0.022 * S, 0.056 * S, L.bandDepth * 0.68, 0.005 * S, 2, 2.3);
    const sideBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSideGem * 1.28, 0], [L.rSideGem * 1.38, 0.016 * S],
        [L.rSideGem * 1.05, 0.020 * S], [0, 0.012 * S]
    ], 8));
    const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rSideGem, 0.008 * S], [L.rSideGem * 0.62, 0.022 * S], [0, 0.024 * S]
    ], 8)));
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const angShoulder = Math.PI * 0.5 - sgn * 0.72;
        const rSh = L.rOuter + 0.006 * S * bandThickness;
        const sx = Math.cos(angShoulder) * rSh;
        const sy = L.ringCenterY + Math.sin(angShoulder) * rSh;

        const enamel = makeMesh(`shoulder_enamel_${sideTag}`, enamelGeo, matEnamel);
        enamel.position.set(sx * 0.96, sy * 0.985, 0);
        enamel.rotation.z = sgn * 0.72;
        animGroup.add(enamel);

        const angGem = Math.PI * 0.5 - sgn * 0.64;
        const gx = Math.cos(angGem) * (L.rOuter + 0.005 * S);
        const gy = L.ringCenterY + Math.sin(angGem) * (L.rOuter + 0.005 * S);

        const bezel = makeMesh(`side_bezel_${sideTag}`, sideBezelGeo, matGold);
        bezel.position.set(gx, gy, 0);
        bezel.rotation.z = -sgn * 0.64;
        animGroup.add(bezel);

        const sGem = makeMesh(`side_gem_${sideTag}`, sideGemGeo, matAccentGem, false);
        sGem.position.set(gx + sgn * 0.009 * S, gy + 0.011 * S, 0);
        sGem.rotation.z = -sgn * 0.64;
        animGroup.add(sGem);

        for (const [zIdx, zSgn] of [[1, 1], [2, -1]]) {
            const angStud = Math.PI * 0.5 - sgn * 1.12;
            const stx = Math.cos(angStud) * (L.rOuter + 0.004 * S);
            const sty = L.ringCenterY + Math.sin(angStud) * (L.rOuter + 0.004 * S);
            const stud = makeMesh(`shoulder_stud_${sideTag}_${zIdx}`, studGeo, matGold);
            stud.position.set(stx, sty, zSgn * (L.bandDepth * 0.34));
            animGroup.add(stud);
        }
    }
    enamelGeo.dispose();
    sideBezelGeo.dispose();
    sideGemGeo.dispose();
    studGeo.dispose();

    // 3. Cathedral Crown Gallery, Medallions & 6 Sculpted Claw Prongs
    const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGem * 0.88, 0],
        [L.rGem * 1.08, L.galleryH * 0.38],
        [L.rGem * 0.96, L.galleryH * 0.72],
        [L.rGem * 1.14, L.galleryH],
        [L.rGem * 0.78, L.galleryH],
        [0, L.galleryH * 0.78]
    ], 8));
    const galleryMesh = markNamedPart(makeMesh('crown_gallery_base', galleryGeo, matGold));
    galleryMesh.position.set(0, L.galleryBaseY, 0);
    animGroup.add(galleryMesh);
    galleryGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.92, 0],
        [L.rGem * 1.18, 0.006 * S],
        [L.rGem * 1.18, 0.018 * S],
        [L.rGem * 0.92, 0.020 * S]
    ], 8));
    const collarMesh = makeMesh('crown_bezel_collar', collarGeo, matTrim);
    collarMesh.position.set(0, L.galleryBaseY + L.galleryH * 0.58, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rMedallion, -0.008 * S], [L.rMedallion * 1.06, 0.004 * S],
        [L.rMedallion * 0.94, 0.009 * S], [0, 0.009 * S]
    ], 16));
    const medZ = L.rGem * 1.04 + 0.004 * S;
    const medY = L.galleryBaseY + L.galleryH * 0.48;
    for (const [mTag, mSign, face] of [['f', 1, '+z'], ['b', -1, '-z']]) {
        const med = makeMesh(`gallery_medallion_${mTag}`, medGeo, matGold);
        med.rotation.x = mSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        med.position.set(0, medY, mSign * medZ);
        animGroup.add(med);

        const decSize = L.rMedallion * 1.66;
        mountSurfaceDecal(`gallery_crest_decal_${mTag}`, med, matCrestDecal, [decSize, decSize], {
            face, shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    medGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rBase = L.rGem * 0.94;
        const rMid = L.rGem * 1.12;
        const rTip = L.rGem * 0.84;
        const pPts = [
            [c * rBase, L.galleryBaseY + L.galleryH * 0.45, s * rBase],
            [c * rMid, L.gemCenterY - L.gemH * 0.04, s * rMid],
            [c * (rMid * 0.98), L.gemCenterY + L.gemH * 0.22, s * (rMid * 0.98)],
            [c * rTip, L.gemCenterY + L.gemH * 0.36, s * rTip]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(pPts, [0.010 * S, 0.009 * S, 0.0075 * S, 0.005 * S], 10, 6, { profile: 'round' }));
        animGroup.add(makeMesh(`crown_prong_${i + 1}`, prongGeo, matGold));
        prongGeo.dispose();
    }

    // 4. Hero Faceted Dual-Layer Enchanted Ruby under core_pivot
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    const rubyOuterRaw = makeLatheProfile([
        [0, -L.gemH * 0.50],
        [L.rGem * 0.58, -L.gemH * 0.28],
        [L.rGem * 1.00, 0.0],
        [L.rGem * 0.96, L.gemH * 0.14],
        [L.rGem * 0.64, L.gemH * 0.44],
        [0, L.gemH * 0.48]
    ], 8);
    const rubyOuterGeo = bakeConvexEdgeHighlight(makeFaceted(rubyOuterRaw), 0.18);
    const rubyOuterMesh = markNamedPart(makeMesh('ruby_outer_crystal', rubyOuterGeo, matRubyOuter, false));
    corePivot.add(rubyOuterMesh);
    rubyOuterGeo.dispose();

    const rubyCoreRaw = makeLatheProfile([
        [0, -L.gemH * 0.34],
        [L.rGem * 0.66, 0.0],
        [L.rGem * 0.42, L.gemH * 0.30],
        [0, L.gemH * 0.33]
    ], 8);
    const rubyCoreGeo = makeFaceted(rubyCoreRaw);
    const rubyCoreMesh = markNamedPart(makeMesh('ruby_inner_heart', rubyCoreGeo, matRubyCore, false));
    corePivot.add(rubyCoreMesh);
    rubyCoreGeo.dispose();

    // 5. Optional Arcane Halo Ring, Floating Rune Motes & Filigree Shoulder Wings
    if (hasArcaneHalo) {
        for (const [wTag, wSgn] of [['l', 1], ['r', -1]]) {
            const wingPts = [
                [wSgn * (L.rOuter * 0.86), L.ringCenterY + L.rOuter * 0.54, 0],
                [wSgn * (L.rOuter * 1.14), L.ringCenterY + L.rOuter * 0.82, 0],
                [wSgn * (L.rOuter * 1.24), L.ringCenterY + L.rOuter * 1.10, 0],
                [wSgn * (L.rOuter * 1.02), L.ringCenterY + L.rOuter * 1.22, 0]
            ];
            const wingGeo = bakeConvexEdgeHighlight(makeTaperedTube(wingPts, [0.011 * S, 0.0095 * S, 0.007 * S, 0.004 * S], 12, 6, { profile: 'strap', aspect: 1.5 }));
            animGroup.add(makeMesh(`shoulder_wing_${wTag}`, wingGeo, matGold));
            wingGeo.dispose();
        }

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringMidY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const haloTilt = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.30, 0, -0.22] });

        const haloSeg = lodSeg(32, 18);
        const haloPts = [];
        for (let i = 0; i < haloSeg; i++) {
            const a = (i / haloSeg) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHaloInner, 0, Math.sin(a) * L.rHaloInner]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.0065 * S, haloSeg, 6, { closed: true, profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0] });
        const haloMesh = markNamedPart(makeMesh('arcane_halo_ring', haloGeo, matArcaneHalo, false));
        haloMesh.userData.allowFloat = true;
        haloTilt.add(haloMesh);
        haloGeo.dispose();

        const nodeRaw = makeLatheProfile([
            [0, -0.018 * S], [0.012 * S, 0], [0, 0.018 * S]
        ], 4);
        const nodeGeo = makeFaceted(nodeRaw);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const nodeMesh = makeMesh(`halo_node_${i + 1}`, nodeGeo, matArcaneHalo, false);
            nodeMesh.position.set(Math.cos(a) * (L.rHaloInner + 0.014 * S), 0, Math.sin(a) * (L.rHaloInner + 0.014 * S));
            nodeMesh.userData.allowFloat = true;
            haloTilt.add(nodeMesh);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.ringMidY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([shankMesh, galleryMesh, rubyOuterMesh], {
        name: 'col_ring_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
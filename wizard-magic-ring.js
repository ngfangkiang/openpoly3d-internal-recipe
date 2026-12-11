// Asset: wizard_magic_ring | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase
export const meta = {
    id: 'wizard_magic_ring',
    name: 'Wizard Magic Ring',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic', 'equipable_ring'],
    sceneTags: ['ring', 'wizard', 'magic', 'arcane', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasArcaneHalo: { type: 'boolean', group: 'structure', default: true },
        hasDisplayCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Archmage Signet',
            values: { rarity: 'epic', accentColor: '', gemSize: 1.0, hasArcaneHalo: true, hasDisplayCushion: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Band',
            values: { rarity: 'rare', accentColor: '', gemSize: 0.75, hasArcaneHalo: false, hasDisplayCushion: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Relic Ring',
            values: { rarity: 'legendary', accentColor: '', gemSize: 1.35, hasArcaneHalo: true, hasDisplayCushion: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Astral Night Glow',
            values: { rarity: 'epic', accentColor: '#00E5FF', gemSize: 1.05, hasArcaneHalo: true, hasDisplayCushion: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Court Signet',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', gemSize: 1.15, hasArcaneHalo: false, hasDisplayCushion: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_wizard_staff', 'arcane_spellbook_tome', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemSize = clamp(options.gemSize, 0.75, 1.35, 1.0);
    const hasArcaneHalo = options.hasArcaneHalo !== undefined ? Boolean(options.hasArcaneHalo) : true;
    const hasDisplayCushion = options.hasDisplayCushion !== undefined ? Boolean(options.hasDisplayCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemSize, hasArcaneHalo, hasDisplayCushion, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gem: '#2F81F7', gold: '#B8C4D0', trim: '#4A5568', velvet: '#243B6B', wood: '#5A3A22' },
        epic: { gem: '#A371F7', gold: '#D4A24C', trim: '#463858', velvet: '#4A2563', wood: '#5E3B24' },
        legendary: { gem: '#FF3B6B', gold: '#E6B84C', trim: '#563338', velvet: '#6B1F33', wood: '#4E2E1E' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthH = hasDisplayCushion ? 0.076 * S : 0;
    const cushionTopY = hasDisplayCushion ? plinthH + 0.024 * S : 0;
    const rRing = 0.095 * S;
    const rBandBot = 0.018 * S;
    const rBandTop = 0.028 * S;
    const ringBottomY = hasDisplayCushion ? (cushionTopY - 0.014 * S) : 0;
    const ringCenterY = ringBottomY + rRing + rBandBot;
    const galleryBaseY = ringCenterY + rRing + rBandTop - 0.012 * S;
    const galleryH = 0.044 * S * gemSize;
    const rGallery = 0.046 * S * gemSize;
    const gemCenterY = galleryBaseY + galleryH + 0.024 * S * gemSize;
    const gemHalfH = 0.056 * S * gemSize;
    const rGem = 0.044 * S * gemSize;

    const L = strictLayout({
        S, gemSize, hasArcaneHalo, hasDisplayCushion,
        plinthH, cushionTopY, rPlinth: 0.145 * S,
        rRing, rBandBot, rBandSide: 0.024 * S, rBandTop, bandHalfZ: 0.030 * S,
        ringBottomY, ringCenterY,
        galleryBaseY, galleryH, rGallery,
        gemCenterY, gemHalfH, rGem,
        rHaloInner: 0.178 * S, rHaloOuter: 0.198 * S,
        rMedallion: 0.028 * S
    });

    const matGold = makeMat('mat_ring_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_ring_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGemCore = makeMat('mat_gem_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.38,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGemShell = makeMat('mat_gem_shell', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matVelvet = makeMat('mat_cushion_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matHalo = makeMat('mat_halo_rune', 'emissive_core', {
        color: gemHex, roughness: 0.22, metalness: 0.32, aoAxis: 'radial_y',
        emissive: gemHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_ring_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#241B35';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) * 0.25 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rad * 0.66 : rad * 0.28;
            const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ring_gold) matByName.mat_ring_gold.color.set(p.gold);
        if (matByName.mat_ring_trim) matByName.mat_ring_trim.color.set(p.trim);
        if (matByName.mat_cushion_velvet) matByName.mat_cushion_velvet.color.set(p.velvet);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_gem_core) {
            matByName.mat_gem_core.color.set(g);
            setDayEmissive(matByName.mat_gem_core, g, 0.38);
            setNightEmissive(matByName.mat_gem_core, g, 1.45);
        }
        if (matByName.mat_halo_rune) {
            matByName.mat_halo_rune.color.set(g);
            setDayEmissive(matByName.mat_halo_rune, g, 0.28);
            setNightEmissive(matByName.mat_halo_rune, g, 1.25);
        }
        if (matByName.mat_ring_crest_decal) {
            setNightEmissive(matByName.mat_ring_crest_decal, g, 0.65);
        }
    });

    const ringGroup = makeGroup('ring_body_group');
    animGroup.add(ringGroup);

    const segN = 28;
    const bandPath = [];
    for (let i = 0; i < segN; i++) {
        const a = -Math.PI * 0.5 + (i / segN) * Math.PI * 2;
        bandPath.push([Math.cos(a) * L.rRing, L.ringCenterY + Math.sin(a) * L.rRing, 0]);
    }
    const bandProfile = [
        [-1.0, -0.58], [-0.82, -0.96], [0.0, -1.04], [0.82, -0.96],
        [1.0, -0.58], [1.0, 0.58], [0.76, 0.96], [0.0, 1.06], [-0.76, 0.96], [-1.0, 0.58]
    ];
    const bandStations = [
        { t: 0.00, profile: bandProfile, scaleX: L.bandHalfZ * 0.78, scaleY: L.rBandBot },
        { t: 0.25, profile: bandProfile, scaleX: L.bandHalfZ * 0.96, scaleY: L.rBandSide },
        { t: 0.50, profile: bandProfile, scaleX: L.bandHalfZ * 1.18, scaleY: L.rBandTop },
        { t: 0.75, profile: bandProfile, scaleX: L.bandHalfZ * 0.96, scaleY: L.rBandSide },
        { t: 1.00, profile: bandProfile, scaleX: L.bandHalfZ * 0.78, scaleY: L.rBandBot }
    ];
    const shankGeo = bakeConvexEdgeHighlight(makeLoftSurface(bandPath, bandStations, {
        tubularSeg: 40, radialSeg: 10, closed: true, normalHint: [0, 0, 1]
    }));
    ringGroup.add(markNamedPart(makeMesh('ring_shank_main', shankGeo, matGold)));
    shankGeo.dispose();

    const innerPath = [];
    const rInnerBand = L.rRing - L.rBandBot * 0.72;
    for (let i = 0; i < segN; i++) {
        const a = -Math.PI * 0.5 + (i / segN) * Math.PI * 2;
        innerPath.push([Math.cos(a) * rInnerBand, L.ringCenterY + Math.sin(a) * rInnerBand, 0]);
    }
    const innerGeo = makeLoftSurface(innerPath, [
        { t: 0.0, profile: 'rect', scaleX: L.bandHalfZ * 0.62, scaleY: 0.008 * S },
        { t: 0.5, profile: 'rect', scaleX: L.bandHalfZ * 0.84, scaleY: 0.009 * S },
        { t: 1.0, profile: 'rect', scaleX: L.bandHalfZ * 0.62, scaleY: 0.008 * S }
    ], { tubularSeg: 32, radialSeg: 8, closed: true, normalHint: [0, 0, 1] });
    ringGroup.add(makeMesh('ring_inner_liner', innerGeo, matTrim));
    innerGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, L.bandHalfZ * 1.42, 0.004 * S, 2, 2.4));
    const footPad = makeMesh('ring_bottom_signet_pad', footPadGeo, matTrim);
    footPad.position.set(0, L.ringBottomY + 0.008 * S, 0);
    ringGroup.add(footPad);
    footPadGeo.dispose();

    const shoulderPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.058 * S, L.bandHalfZ * 1.56, 0.005 * S, 2, 2.4));
    const sideGemRaw = makeFaceted(makeLatheProfile([
        [0, -0.016 * S], [0.012 * S, 0], [0, 0.016 * S]
    ], 6));
    const sideGemGeo = bakeConvexEdgeHighlight(sideGemRaw);
    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

    for (const [si, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'r' : 'l';
        const plate = makeMesh(`ring_shoulder_plate_${tag}`, shoulderPlateGeo, matTrim);
        plate.position.set(sgn * (L.rRing + L.rBandSide * 0.82), L.ringCenterY + 0.016 * S, 0);
        plate.rotation.z = -sgn * 0.16;
        ringGroup.add(markNamedPart(plate));

        const sGem = makeMesh(`ring_shoulder_gem_${tag}`, sideGemGeo, matGemCore, false);
        sGem.position.set(sgn * (L.rRing + L.rBandSide * 1.18), L.ringCenterY + 0.018 * S, 0);
        sGem.rotation.z = -sgn * (Math.PI * 0.5 + 0.16);
        ringGroup.add(sGem);

        for (const [zi, zSign] of [-1, 1].entries()) {
            const zFace = zSign * (L.bandHalfZ * 0.88);
            const scrollPts = [
                [sgn * (L.rRing + 0.002 * S), L.ringCenterY - 0.020 * S, zFace],
                [sgn * (L.rRing + 0.016 * S), L.ringCenterY + 0.032 * S, zFace * 1.06],
                [sgn * (L.rRing * 0.72), L.ringCenterY + L.rRing * 0.82, zFace * 1.10],
                [sgn * (L.rGallery * 0.72), L.galleryBaseY + 0.008 * S, zFace * 0.78]
            ];
            const scrollGeo = makeTaperedTube(scrollPts, [0.0055 * S, 0.007 * S, 0.0065 * S, 0.005 * S], 12, 6, { profile: 'd_trim' });
            const faceTag = zSign > 0 ? 'front' : 'back';
            ringGroup.add(makeMesh(`ring_${faceTag}_filigree_${tag}`, scrollGeo, matGold));
            scrollGeo.dispose();

            const riv = makeMesh(`ring_rivet_${si * 2 + zi + 1}`, rivetGeo, matGold);
            riv.position.set(sgn * (L.rRing + L.rBandSide * 0.86), L.ringCenterY + 0.046 * S, zSign * L.bandHalfZ * 0.56);
            ringGroup.add(riv);
        }
    }
    shoulderPlateGeo.dispose();
    sideGemGeo.dispose();
    rivetGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.galleryBaseY - 0.004 * S], [L.rGallery * 0.84, L.galleryBaseY - 0.004 * S],
        [L.rGallery * 0.94, L.galleryBaseY + 0.010 * S], [L.rGallery * 0.78, L.galleryBaseY + 0.016 * S],
        [0, L.galleryBaseY + 0.016 * S]
    ], 8));
    ringGroup.add(makeMesh('ring_bezel_collar', collarGeo, matTrim));
    collarGeo.dispose();

    const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.galleryBaseY + 0.008 * S], [L.rGallery * 0.76, L.galleryBaseY + 0.008 * S],
        [L.rGallery * 1.06, L.galleryBaseY + L.galleryH * 0.68], [L.rGallery * 0.96, L.galleryBaseY + L.galleryH],
        [0, L.galleryBaseY + L.galleryH]
    ], 8));
    ringGroup.add(markNamedPart(makeMesh('ring_bezel_gallery', galleryGeo, matGold)));
    galleryGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const prongPts = [
            [c * L.rGallery * 0.86, L.galleryBaseY + L.galleryH * 0.42, s * L.rGallery * 0.86],
            [c * L.rGem * 1.18, L.gemCenterY - L.gemHalfH * 0.06, s * L.rGem * 1.18],
            [c * L.rGem * 1.12, L.gemCenterY + L.gemHalfH * 0.26, s * L.rGem * 1.12],
            [c * L.rGem * 0.84, L.gemCenterY + L.gemHalfH * 0.44, s * L.rGem * 0.84]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.009 * S, 0.008 * S, 0.0065 * S, 0.004 * S], 10, 6);
        ringGroup.add(makeMesh(`ring_prong_${i + 1}`, prongGeo, matGold));
        prongGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', ringGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
    });
    const gemCoreRaw = makeFaceted(makeLatheProfile([
        [0, -L.gemHalfH], [L.rGem * 0.72, -L.gemHalfH * 0.42],
        [L.rGem, 0], [L.rGem * 0.76, L.gemHalfH * 0.48], [0, L.gemHalfH]
    ], 8));
    const gemCoreGeo = bakeConvexEdgeHighlight(gemCoreRaw);
    corePivot.add(markNamedPart(makeMesh('ring_gem_core', gemCoreGeo, matGemCore, false)));
    gemCoreGeo.dispose();

    const gemShellRaw = makeFaceted(makeLatheProfile([
        [0, -L.gemHalfH * 1.08], [L.rGem * 0.80, -L.gemHalfH * 0.46],
        [L.rGem * 1.12, 0], [L.rGem * 0.84, L.gemHalfH * 0.52], [0, L.gemHalfH * 1.10]
    ], 8));
    corePivot.add(makeMesh('ring_gem_shell', gemShellRaw, matGemShell, false));
    gemShellRaw.dispose();

    if (hasDisplayCushion) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.010 * S], [L.rPlinth * 0.96, 0.010 * S], [L.rPlinth, 0.026 * S],
            [L.rPlinth * 0.88, L.plinthH * 0.84], [L.rPlinth * 0.92, L.plinthH], [0, L.plinthH]
        ], 8));
        animGroup.add(markNamedPart(makeMesh('plinth_base_wood', plinthGeo, matWood)));
        plinthGeo.dispose();

        const rimLowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.008 * S], [L.rPlinth * 1.02, 0.008 * S],
            [L.rPlinth * 1.02, 0.022 * S], [L.rPlinth * 0.92, 0.022 * S], [0, 0.012 * S]
        ], 8));
        animGroup.add(makeMesh('plinth_brass_rim', rimLowerGeo, matGold));
        rimLowerGeo.dispose();

        const rimUpperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.plinthH - 0.008 * S], [L.rPlinth * 0.96, L.plinthH - 0.008 * S],
            [L.rPlinth * 0.96, L.plinthH + 0.006 * S], [L.rPlinth * 0.82, L.plinthH + 0.006 * S], [0, L.plinthH]
        ], 8));
        animGroup.add(makeMesh('plinth_upper_trim', rimUpperGeo, matGold));
        rimUpperGeo.dispose();

        const cushionGeo = makeLatheProfile([
            [0, L.plinthH - 0.002 * S], [L.rPlinth * 0.82, L.plinthH - 0.002 * S],
            [L.rPlinth * 0.78, L.plinthH + 0.016 * S], [L.rPlinth * 0.48, L.cushionTopY],
            [0, L.cushionTopY + 0.003 * S]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('plinth_velvet_cushion', cushionGeo, matVelvet)));
        cushionGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.2));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matGold);
            foot.position.set(Math.cos(a) * L.rPlinth * 0.78, 0.007 * S, Math.sin(a) * L.rPlinth * 0.78);
            foot.rotation.y = -a;
            animGroup.add(foot);
        }
        footGeo.dispose();

        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.007 * S], [L.rMedallion, -0.007 * S],
            [L.rMedallion * 1.06, 0.002 * S], [L.rMedallion * 0.94, 0.007 * S], [0, 0.007 * S]
        ], 16));
        medGeo.rotateX(Math.PI * 0.5);
        const medallion = makeMesh('plinth_front_medallion', medGeo, matGold);
        medallion.position.set(0, L.plinthH * 0.52, L.rPlinth * 0.93);
        animGroup.add(medallion);
        medGeo.dispose();

        const dSize = L.rMedallion * 1.72;
        mountSurfaceDecal('plinth_crest_decal', medallion, matCrestDecal, [dSize, dSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    if (hasArcaneHalo) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y' }
        });
        const haloOffset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });

        const haloPath = [];
        const rHaloMid = (L.rHaloInner + L.rHaloOuter) * 0.5;
        const haloSeg = 32;
        for (let i = 0; i < haloSeg; i++) {
            const a = (i / haloSeg) * Math.PI * 2;
            haloPath.push([Math.cos(a) * rHaloMid, 0, Math.sin(a) * rHaloMid]);
        }
        const haloGeo = makeLoftSurface(haloPath, [
            { t: 0.0, profile: 'rect', scaleX: (L.rHaloOuter - L.rHaloInner) * 0.5, scaleY: 0.005 * S },
            { t: 1.0, profile: 'rect', scaleX: (L.rHaloOuter - L.rHaloInner) * 0.5, scaleY: 0.005 * S }
        ], { tubularSeg: 36, radialSeg: 6, closed: true, normalHint: [0, 1, 0] });
        const haloMesh = makeMesh('halo_rune_band', haloGeo, matGold, false);
        haloMesh.userData.allowFloat = true;
        haloOffset.add(markNamedPart(haloMesh));
        haloGeo.dispose();

        const glyphGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.2));
        const orbRaw = makeFaceted(makeLatheProfile([
            [0, -0.016 * S], [0.012 * S, 0], [0, 0.016 * S]
        ], 6));
        const orbGeo = bakeConvexEdgeHighlight(orbRaw);

        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const glyph = makeMesh(`halo_glyph_${i + 1}`, glyphGeo, matHalo, false);
            glyph.position.set(Math.cos(a) * rHaloMid, 0, Math.sin(a) * rHaloMid);
            glyph.rotation.y = -a;
            glyph.userData.allowFloat = true;
            haloOffset.add(glyph);

            const oa = a + Math.PI * 0.25;
            const orb = makeMesh(`orb_${i + 1}`, orbGeo, matHalo, false);
            orb.position.set(Math.cos(oa) * (rHaloMid + 0.018 * S), (i % 2 === 0 ? 1 : -1) * 0.016 * S, Math.sin(oa) * (rHaloMid + 0.018 * S));
            orb.userData.allowFloat = true;
            haloOffset.add(orb);
        }
        glyphGeo.dispose();
        orbGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(ringGroup, { name: 'col_ring_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
// Asset: sapphire_ring | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Royal sapphire signet ring with cathedral shoulders, faceted star-core gem, pavé halo & optional velvet cushion.

export const meta = {
    id: 'sapphire_ring',
    name: 'Royal Sapphire Signet Ring',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equipable_relic', 'magic_ring'],
    sceneTags: ['ring', 'sapphire', 'gem', 'jewelry', 'loot', 'pickup', 'fantasy', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        metalFinish: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'platinum_silver', 'rose_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasVelvetCushion: { type: 'boolean', group: 'structure', default: true },
        hasHaloStones: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Sapphire Signet', values: { metalFinish: 'royal_gold', accentColor: '', gemSize: 1.0, hasVelvetCushion: true, hasHaloStones: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Band Relic', values: { metalFinish: 'platinum_silver', accentColor: '', gemSize: 0.8, hasVelvetCushion: false, hasHaloStones: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Sovereign Crown Ring', values: { metalFinish: 'royal_gold', accentColor: '', gemSize: 1.3, hasVelvetCushion: true, hasHaloStones: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Starlight Arcane Ring', values: { metalFinish: 'platinum_silver', accentColor: '#00C8FF', gemSize: 1.1, hasVelvetCushion: true, hasHaloStones: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rose Halo Signet', values: { metalFinish: 'rose_bronze', accentColor: '#4F6BFF', gemSize: 1.0, hasVelvetCushion: false, hasHaloStones: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'emerald_amulet_pendant', 'arcane_spell_tome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const metalFinish = pick(options.metalFinish, ['royal_gold', 'platinum_silver', 'rose_bronze'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemSize = clamp(options.gemSize, 0.75, 1.35, 1.0);
    const hasVelvetCushion = options.hasVelvetCushion !== undefined ? Boolean(options.hasVelvetCushion) : true;
    const hasHaloStones = options.hasHaloStones !== undefined ? Boolean(options.hasHaloStones) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ metalFinish, accentColor, gemSize, hasVelvetCushion, hasHaloStones, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        royal_gold: { metal: '#D8A848', metalDark: '#9A6F28', gem: '#2468F0', core: '#1A56E8', enamel: '#1C2E52', velvet: '#6E1D33' },
        platinum_silver: { metal: '#C6D2DF', metalDark: '#7C8B9C', gem: '#1E74FF', core: '#1660E6', enamel: '#1D293E', velvet: '#24325C' },
        rose_bronze: { metal: '#D68E76', metalDark: '#945746', gem: '#345CEB', core: '#274BE0', enamel: '#2B2246', velvet: '#5A223A' }
    };
    const pal = PALETTES[metalFinish] || PALETTES.royal_gold;
    const gemHex = resolveHex(accentColor, pal.gem);
    const coreHex = resolveHex(accentColor, pal.core);

    const rRingVal = 0.118 * S;
    const bandThickVal = 0.022 * S;
    const plinthHVal = 0.038 * S;
    const cushionTopYVal = hasVelvetCushion ? 0.090 * S : 0;
    const ringBaseYVal = hasVelvetCushion ? cushionTopYVal - 0.015 * S : 0;
    const ringCenterYVal = ringBaseYVal + rRingVal + bandThickVal;
    const rGemXVal = 0.060 * S * gemSize;
    const rGemYVal = 0.044 * S * gemSize;
    const rGemZVal = 0.050 * S * gemSize;
    const galleryYVal = ringCenterYVal + rRingVal + 0.016 * S;
    const gemYVal = galleryYVal + rGemYVal * 0.72 + 0.014 * S;

    const L = strictLayout({
        S,
        gemScale: gemSize,
        rRing: rRingVal,
        bandThick: bandThickVal,
        bandW: 0.052 * S,
        plinthH: plinthHVal,
        rPlinth: 0.172 * S,
        cushionTopY: cushionTopYVal,
        ringBaseY: ringBaseYVal,
        ringCenterY: ringCenterYVal,
        galleryY: galleryYVal,
        gemY: gemYVal,
        rGemX: rGemXVal,
        rGemY: rGemYVal,
        rGemZ: rGemZVal,
        hasVelvetCushion,
        hasHaloStones
    });

    const matMetal = makeMat('mat_ring_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        clearcoat: 0.35, clearcoatRoughness: 0.18
    });
    const matMetalDark = makeMat('mat_ring_gallery', 'secondary_trim', {
        color: pal.metalDark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matEnamel = makeMat('mat_ring_enamel', 'cloth_accent', {
        color: pal.enamel, roughness: 0.72, metalness: 0.04
    });
    const matSapphire = makeMat('mat_sapphire_outer', 'glass_clear', {
        color: gemHex, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.68, side: THREE.FrontSide, depthWrite: false,
        hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.06
    });
    const matGemCore = makeMat('mat_sapphire_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matDiamond = makeMat('mat_halo_diamond', 'primary_surface', {
        color: '#EEF8FF', roughness: 0.10, metalness: 0.28,
        clearcoat: 0.9, clearcoatRoughness: 0.06,
        emissive: '#B8E4FF', emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: '#B8E4FF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#B8E4FF', nightEmissiveIntensity: 0.55
    });
    const matVelvet = makeMat('mat_cushion_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: '#5A3A22', roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });

    const matPlaqueDecal = makeCanvasDecal('mat_ring_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2219';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E2B857';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#2A78FF';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 34);
        ctx2d.lineTo(w * 0.5 + 24, 62);
        ctx2d.lineTo(w * 0.5, 90);
        ctx2d.lineTo(w * 0.5 - 24, 62);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#EAF6FF';
        ctx2d.lineWidth = 3;
        ctx2d.stroke();
        ctx2d.fillStyle = '#F5DCA0';
        ctx2d.font = 'bold 44px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROYAL SAPPHIRE', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.metalFinish] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.gem);
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_ring_metal) matByName.mat_ring_metal.color.set(p.metal);
        if (matByName.mat_ring_gallery) matByName.mat_ring_gallery.color.set(p.metalDark);
        if (matByName.mat_ring_enamel) matByName.mat_ring_enamel.color.set(p.enamel);
        if (matByName.mat_cushion_velvet) matByName.mat_cushion_velvet.color.set(p.velvet);
        if (matByName.mat_sapphire_outer) matByName.mat_sapphire_outer.color.set(g);
        if (matByName.mat_sapphire_core) {
            matByName.mat_sapphire_core.color.set(c);
            setDayEmissive(matByName.mat_sapphire_core, c, 0.38);
            setNightEmissive(matByName.mat_sapphire_core, c, 1.55);
        }
        if (matByName.mat_halo_diamond) {
            setDayEmissive(matByName.mat_halo_diamond, '#B8E4FF', 0.08);
            setNightEmissive(matByName.mat_halo_diamond, '#B8E4FF', 0.55);
        }
    });

    let cushionGroup = null;
    if (L.hasVelvetCushion) {
        cushionGroup = makeGroup('ring_display_cushion_group');
        animGroup.add(cushionGroup);

        const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [L.rPlinth, 0],
            [L.rPlinth * 0.96, L.plinthH * 0.36],
            [L.rPlinth * 0.88, L.plinthH * 0.62],
            [L.rPlinth * 0.92, L.plinthH],
            [0, L.plinthH]
        ], 8)));
        const plinthMesh = markNamedPart(makeMesh('ring_plinth_base', plinthGeo, matWood));
        plinthMesh.rotation.y = Math.PI / 8;
        cushionGroup.add(plinthMesh);
        plinthGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [L.rPlinth * 0.89, L.plinthH - 0.008 * S],
            [L.rPlinth * 0.95, L.plinthH - 0.004 * S],
            [L.rPlinth * 0.95, L.plinthH + 0.007 * S],
            [L.rPlinth * 0.86, L.plinthH + 0.007 * S],
            [L.rPlinth * 0.86, L.plinthH - 0.004 * S]
        ], 8)));
        const rimMesh = makeMesh('ring_plinth_brass_rim', rimGeo, matMetal);
        rimMesh.rotation.y = Math.PI / 8;
        cushionGroup.add(rimMesh);
        rimGeo.dispose();

        const footGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.036 * S, 0.005 * S, 2, 2.4);
        const rFoot = L.rPlinth * 0.80;
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const foot = makeMesh(`ring_plinth_foot_${i + 1}`, footGeo, matMetalDark);
            foot.position.set(Math.cos(ang) * rFoot, 0.008 * S, Math.sin(ang) * rFoot);
            foot.rotation.y = -ang;
            cushionGroup.add(foot);
        }
        footGeo.dispose();

        const pillowH = 0.062 * S;
        const pillowGeo = makeRoundedBox(0.228 * S, pillowH, 0.228 * S, 0.028 * S, 3, 2.35);
        const pillowMesh = markNamedPart(makeMesh('ring_velvet_cushion', pillowGeo, matVelvet));
        pillowMesh.position.set(0, L.cushionTopY - pillowH * 0.5, 0);
        cushionGroup.add(pillowMesh);
        pillowGeo.dispose();

        const cordPts = [];
        const cordSegs = 24;
        const cordHalf = 0.114 * S;
        for (let i = 0; i < cordSegs; i++) {
            const a = (i / cordSegs) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * cordHalf;
            const sz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72) * cordHalf;
            cordPts.push([sx, L.cushionTopY - pillowH * 0.44, sz]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0075 * S, 28, 6, { closed: true });
        cushionGroup.add(makeMesh('ring_cushion_gold_cord', cordGeo, matMetal));
        cordGeo.dispose();

        const tasselGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0.004 * S], [0.009 * S, 0.014 * S], [0.005 * S, 0.022 * S], [0, 0.024 * S]
        ], 8);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const tassel = makeMesh(`ring_cushion_tassel_${i + 1}`, tasselGeo, matMetal);
            tassel.position.set(Math.cos(ang) * 0.136 * S, L.plinthH + 0.006 * S, Math.sin(ang) * 0.136 * S);
            tassel.rotation.set(Math.sin(ang) * 0.55, 0, -Math.cos(ang) * 0.55);
            cushionGroup.add(tassel);
        }
        tasselGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.116 * S, 0.032 * S, 0.012 * S, 0.003 * S, 2, 2.5));
        const plaqueMesh = makeMesh('ring_plinth_plaque', plaqueGeo, matMetal);
        mountOnBounds(plaqueMesh, plinthMesh, '+z', 0.004 * S, [0, -0.002 * S, 0], cushionGroup);
        plaqueGeo.dispose();
        mountSurfaceDecal('ring_plinth_plaque_decal', plaqueMesh, matPlaqueDecal, [0.102 * S, 0.024 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cushionGroup
        });
    }

    const ringGroup = makeGroup('ring_hero_assembly');
    animGroup.add(ringGroup);

    // Primary cathedral shank in XY plane (open finger hole along Z)
    const shankSegs = 32;
    const shankPts = [];
    const shankRadii = [];
    for (let i = 0; i < shankSegs; i++) {
        const theta = (i / shankSegs) * Math.PI * 2;
        const topFactor = Math.max(0, Math.sin(theta));
        const rx = L.rRing * (1 + 0.04 * topFactor);
        const ry = L.rRing;
        shankPts.push([Math.cos(theta) * rx, L.ringCenterY + Math.sin(theta) * ry, 0]);
        const rLocal = L.bandThick * (0.86 + 0.34 * Math.pow(topFactor, 1.4));
        shankRadii.push(rLocal);
    }
    const shankGeo = bakeConvexEdgeHighlight(makeTaperedTube(shankPts, shankRadii, 36, 10, {
        closed: true, profile: 'd_trim', aspect: 1.38, normalHint: [0, 0, 1]
    }));
    ringGroup.add(markNamedPart(makeMesh('ring_band_shank', shankGeo, matMetal)));
    shankGeo.dispose();

    // Inner comfort-fit dark recessed channel & twin outer milgrain rails
    for (const [ri, zSign] of [-1, 1].entries()) {
        const railPts = [];
        for (let i = 0; i < 28; i++) {
            const theta = (i / 28) * Math.PI * 2;
            const topFactor = Math.max(0, Math.sin(theta));
            const rx = (L.rRing + 0.004 * S) * (1 + 0.04 * topFactor);
            const ry = L.rRing + 0.004 * S;
            railPts.push([Math.cos(theta) * rx, L.ringCenterY + Math.sin(theta) * ry, zSign * (L.bandW * 0.48)]);
        }
        const railGeo = makeTaperedTube(railPts, 0.0062 * S, 32, 6, { closed: true });
        ringGroup.add(makeMesh(`ring_milgrain_rail_${ri + 1}`, railGeo, matMetalDark));
        railGeo.dispose();

        // Recessed midnight enamel inlay band along lower/side shank (guarantees PBR contrast even without cushion)
        const enamelPts = [];
        for (let i = 0; i <= 18; i++) {
            const theta = -Math.PI * 0.88 + (i / 18) * (Math.PI * 0.76);
            const rx = L.rRing + L.bandThick * 0.74;
            const ry = L.rRing + L.bandThick * 0.74;
            enamelPts.push([Math.cos(theta) * rx, L.ringCenterY + Math.sin(theta) * ry, zSign * 0.009 * S]);
        }
        const enamelGeo = makeTaperedTube(enamelPts, 0.0052 * S, 20, 6, { profile: 'strap', aspect: 1.4, normalHint: [0, 0, 1] });
        ringGroup.add(makeMesh(`ring_enamel_inlay_${ri + 1}`, enamelGeo, matEnamel));
        enamelGeo.dispose();
    }

    // Cathedral split shoulders & front/back goldsmith scroll volutes
    for (const [si, sideSign] of [-1, 1].entries()) {
        const sideTag = sideSign < 0 ? 'r' : 'l';
        for (const [zi, zSign] of [-1, 1].entries()) {
            const zTag = zSign < 0 ? 'back' : 'front';
            const archPts = [
                [sideSign * L.rRing * 0.96, L.ringCenterY + L.rRing * 0.34, zSign * 0.017 * S],
                [sideSign * L.rRing * 0.78, L.ringCenterY + L.rRing * 0.80, zSign * 0.022 * S],
                [sideSign * (L.rGemX * 0.96), L.galleryY + 0.008 * S, zSign * (L.rGemZ * 0.62)]
            ];
            const archGeo = makeTaperedTube(archPts, [0.0095 * S, 0.0085 * S, 0.0072 * S], 12, 6, {
                profile: 'strap', aspect: 1.35, normalHint: [0, 0, 1]
            });
            ringGroup.add(makeMesh(`ring_cathedral_arch_${sideTag}_${zTag}`, archGeo, matMetal));
            archGeo.dispose();

            const scrollPts = [
                [sideSign * L.rRing * 0.88, L.ringCenterY + L.rRing * 0.56, zSign * 0.022 * S],
                [sideSign * L.rRing * 0.70, L.ringCenterY + L.rRing * 0.72, zSign * 0.026 * S],
                [sideSign * L.rRing * 0.56, L.ringCenterY + L.rRing * 0.86, zSign * 0.023 * S],
                [sideSign * L.rRing * 0.62, L.ringCenterY + L.rRing * 0.96, zSign * 0.020 * S]
            ];
            const scrollGeo = makeTaperedTube(scrollPts, [0.006 * S, 0.0055 * S, 0.0045 * S, 0.0035 * S], 10, 6);
            ringGroup.add(makeMesh(`ring_filigree_scroll_${sideTag}_${zTag}`, scrollGeo, matMetalDark));
            scrollGeo.dispose();
        }

        // Embossed royal crest stud on each shoulder flank
        const crestGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.014 * S, 0.002 * S], [0.010 * S, 0.008 * S], [0, 0.011 * S]
        ], 6)));
        const crest = makeMesh(`ring_shoulder_crest_${sideTag}`, crestGeo, matMetal);
        crest.position.set(sideSign * (L.rRing + L.bandThick * 0.62), L.ringCenterY + L.rRing * 0.36, 0);
        crest.rotation.z = -sideSign * Math.PI * 0.40;
        ringGroup.add(crest);
        crestGeo.dispose();
    }

    // Royal Crown Basket Gallery
    const galleryGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.galleryY - 0.020 * S],
        [L.rGemX * 0.72, L.galleryY - 0.016 * S],
        [L.rGemX * 0.96, L.galleryY + 0.004 * S],
        [L.rGemX * 1.10, L.galleryY + 0.024 * S],
        [L.rGemX * 0.94, L.galleryY + 0.026 * S],
        [L.rGemX * 0.76, L.galleryY + 0.004 * S],
        [0, L.galleryY - 0.006 * S]
    ], 8, [1.0, 1.0, L.rGemZ / L.rGemX])));
    ringGroup.add(markNamedPart(makeMesh('ring_crown_gallery', galleryGeo, matMetalDark)));
    galleryGeo.dispose();

    const bezelRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        bezelRingPts.push([Math.cos(a) * L.rGemX * 1.06, L.galleryY + 0.022 * S, Math.sin(a) * L.rGemZ * 1.06]);
    }
    const bezelRingGeo = makeTaperedTube(bezelRingPts, 0.0075 * S, 20, 6, { closed: true });
    ringGroup.add(makeMesh('ring_gallery_bezel_ring', bezelRingGeo, matMetal));
    bezelRingGeo.dispose();

    // 4 Sculpted Claw Prongs hugging the sapphire pavilion & table bevel
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const prongPts = [
            [c * L.rGemX * 0.84, L.galleryY - 0.004 * S, s * L.rGemZ * 0.84],
            [c * (L.rGemX * 1.09 + 0.004 * S), L.gemY - L.rGemY * 0.06, s * (L.rGemZ * 1.09 + 0.004 * S)],
            [c * (L.rGemX * 1.05 + 0.003 * S), L.gemY + L.rGemY * 0.56, s * (L.rGemZ * 1.05 + 0.003 * S)],
            [c * (L.rGemX * 0.78), L.gemY + L.rGemY * 0.82, s * (L.rGemZ * 0.78)]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.0095 * S, 0.0085 * S, 0.0072 * S, 0.0048 * S], 12, 6);
        ringGroup.add(markNamedPart(makeMesh(`ring_claw_prong_${i + 1}`, prongGeo, matMetal)));
        prongGeo.dispose();
    }

    // 4 Cardinal Gallery Ribs
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const c = Math.cos(ang), s = Math.sin(ang);
        makeStrutBetween(
            `ring_gallery_rib_${i + 1}`,
            [c * L.rGemX * 0.68, L.galleryY - 0.012 * S, s * L.rGemZ * 0.68],
            [c * L.rGemX * 1.04, L.galleryY + 0.022 * S, s * L.rGemZ * 1.04],
            0.0055 * S, matMetal, { embed: 0.006 * S, radialSeg: 6, parent: ringGroup }
        );
    }

    // Hero Faceted Sapphire mounted under standard core_pivot
    const corePivot = mountPivotAtLocal('core_pivot', ringGroup, [0, L.gemY, 0], {
        role: 'energy_core', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rGemY * 0.74],
        [L.rGemX * 0.74, -L.rGemY * 0.04],
        [L.rGemX * 0.56, L.rGemY * 0.54],
        [0, L.rGemY * 0.68]
    ], 8, [1.0, 1.0, L.rGemZ / L.rGemX])));
    corePivot.add(markNamedPart(makeMesh('sapphire_inner_star_core', coreGeo, matGemCore, false)));
    coreGeo.dispose();

    const sapphireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rGemY * 0.96],
        [L.rGemX * 0.58, -L.rGemY * 0.54],
        [L.rGemX * 1.02, -L.rGemY * 0.04],
        [L.rGemX * 1.02, L.rGemY * 0.14],
        [L.rGemX * 0.84, L.rGemY * 0.56],
        [L.rGemX * 0.60, L.rGemY * 0.86],
        [0, L.rGemY * 0.88]
    ], 8, [1.0, 1.0, L.rGemZ / L.rGemX])));
    const sapphireMesh = markNamedPart(makeMesh('sapphire_hero_gem', sapphireGeo, matSapphire, false));
    sapphireMesh.rotation.y = Math.PI / 8;
    corePivot.add(sapphireMesh);
    sapphireGeo.dispose();

    // Optional Pavé Diamond Halo + Shoulder Accent Gems
    if (L.hasHaloStones) {
        const rHaloX = L.rGemX * 1.24 + 0.008 * S;
        const rHaloZ = L.rGemZ * 1.24 + 0.008 * S;
        const haloCupGeo = makeLatheProfile([
            [0, -0.008 * S], [0.011 * S, -0.006 * S], [0.014 * S, 0.005 * S], [0.010 * S, 0.007 * S], [0, 0.002 * S]
        ], 8);
        const haloGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.004 * S], [0.011 * S, 0.004 * S], [0.007 * S, 0.011 * S], [0, 0.012 * S]
        ], 6)));

        const haloCount = 8;
        for (let i = 0; i < haloCount; i++) {
            const ang = (i / haloCount) * Math.PI * 2;
            const hx = Math.cos(ang) * rHaloX;
            const hz = Math.sin(ang) * rHaloZ;
            const hy = L.galleryY + 0.020 * S;

            const cup = makeMesh(`ring_halo_bezel_${i + 1}`, haloCupGeo, matMetal);
            cup.position.set(hx, hy, hz);
            ringGroup.add(cup);

            const gem = makeMesh(`ring_halo_diamond_${i + 1}`, haloGemGeo, matDiamond);
            gem.position.set(hx, hy + 0.002 * S, hz);
            ringGroup.add(gem);

            makeStrutBetween(
                `ring_halo_bridge_${i + 1}`,
                [Math.cos(ang) * L.rGemX * 0.96, L.galleryY + 0.014 * S, Math.sin(ang) * L.rGemZ * 0.96],
                [hx, hy - 0.002 * S, hz],
                0.0045 * S, matMetalDark, { embed: 0.004 * S, radialSeg: 6, parent: ringGroup }
            );
        }

        // Shoulder pavé triplet accents on left & right upper band
        const shGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.003 * S], [0.009 * S, 0.003 * S], [0.006 * S, 0.009 * S], [0, 0.010 * S]
        ], 6)));
        for (const [si, sideSign] of [-1, 1].entries()) {
            const sideTag = sideSign < 0 ? 'r' : 'l';
            for (const [ti, deg] of [48, 60, 72].entries()) {
                const rad = (deg * Math.PI) / 180;
                const sx = sideSign * Math.cos(rad) * (L.rRing + L.bandThick * 0.98);
                const sy = L.ringCenterY + Math.sin(rad) * (L.rRing + L.bandThick * 0.98);
                const sg = makeMesh(`ring_shoulder_gem_${sideTag}_${ti + 1}`, shGemGeo, matDiamond);
                sg.position.set(sx, sy, 0);
                sg.rotation.z = -sideSign * (Math.PI * 0.5 - rad);
                ringGroup.add(sg);
            }
        }
        haloCupGeo.dispose();
        haloGemGeo.dispose();
        shGemGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(ringGroup, { name: 'col_sapphire_ring', type: 'box', parentNode: animGroup, layer: 'pickup' });
    if (cushionGroup) {
        addAutoCollider(cushionGroup, { name: 'col_ring_cushion', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
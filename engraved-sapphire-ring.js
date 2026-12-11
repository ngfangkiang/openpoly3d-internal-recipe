// Asset: engraved_sapphire_ring | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup (handheld_showcase) | Heroic Engraved Signet Ring with Faceted Sapphire & Velvet Plinth
// Controls: metalFinish, accentColor, bandWidth, hasVelvetStand, hasSideGems, nightMode, scale

export const meta = {
    id: 'engraved_sapphire_ring',
    name: 'Engraved Sapphire Ring',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'wearable_relic'],
    sceneTags: ['ring', 'sapphire', 'jewelry', 'engraved', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        metalFinish: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'sterling_silver', 'rose_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bandWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasVelvetStand: { type: 'boolean', group: 'structure', default: true },
        hasSideGems: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold Sapphire', values: { metalFinish: 'royal_gold', accentColor: '', bandWidth: 1.0, hasVelvetStand: true, hasSideGems: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slender Silver Band', values: { metalFinish: 'sterling_silver', accentColor: '', bandWidth: 0.78, hasVelvetStand: false, hasSideGems: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Sovereign Signet', values: { metalFinish: 'royal_gold', accentColor: '', bandWidth: 1.24, hasVelvetStand: true, hasSideGems: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Starlight Arcane Glow', values: { metalFinish: 'sterling_silver', accentColor: '#00D8FF', bandWidth: 1.05, hasVelvetStand: true, hasSideGems: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rose Bronze Heirloom', values: { metalFinish: 'rose_bronze', accentColor: '#7B3FFF', bandWidth: 1.15, hasVelvetStand: false, hasSideGems: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'ornate_ruby_amulet', 'stylized_treasure_chest', 'arcane_signet_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLoftSurface, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const metalFinish = pick(options.metalFinish, ['royal_gold', 'sterling_silver', 'rose_bronze'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bandWidth = clamp(options.bandWidth, 0.78, 1.25, 1.0);
    const hasVelvetStand = options.hasVelvetStand !== undefined ? Boolean(options.hasVelvetStand) : true;
    const hasSideGems = options.hasSideGems !== undefined ? Boolean(options.hasSideGems) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ metalFinish, accentColor, bandWidth, hasVelvetStand, hasSideGems, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        royal_gold: { metal: '#D4A24C', trim: '#7A5928', gem: '#1E6BFF', velvet: '#34224A', brass: '#C6923A' },
        sterling_silver: { metal: '#C2CCD8', trim: '#535D6B', gem: '#1E82FF', velvet: '#1F2F4D', brass: '#98A4B3' },
        rose_bronze: { metal: '#C9856B', trim: '#6B4236', gem: '#3A5CFF', velvet: '#422036', brass: '#B67258' }
    };
    const pal = PALETTES[metalFinish] || PALETTES.royal_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const standH = hasVelvetStand ? 0.088 * S : 0;
    const rRing = 0.148 * S;
    const shankThick = 0.028 * S;
    const shankW = 0.070 * S * bandWidth;
    const ringCenterY = standH + rRing + shankThick * 0.42 - (hasVelvetStand ? 0.014 * S : 0);
    const bezelBaseY = ringCenterY + rRing + shankThick * 0.34;
    const rSapphire = 0.068 * S * (0.90 + 0.10 * bandWidth);
    const gemH = 0.064 * S;
    const gemCenterY = bezelBaseY + 0.036 * S;
    const rSideGem = 0.028 * S;
    const rStand = 0.185 * S;

    const L = strictLayout({
        S, bandWidth, standH, rRing, shankThick, shankW, ringCenterY,
        bezelBaseY, rSapphire, gemH, gemCenterY, rSideGem, rStand
    });

    const matBand = makeMat('mat_ring_band', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_ring_filigree', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'metal'
    });
    const matSapphire = makeMat('mat_sapphire_core', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.22, hdrClearcoat: 1.0,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCrystalCoat = makeMat('mat_sapphire_coat', 'glass_clear', {
        color: '#BCE6FF', roughness: 0.06, metalness: 0.12,
        transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
    });
    const matVelvet = makeMat('mat_velvet_cushion', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPlinthBrass = makeMat('mat_plinth_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });

    const decalEngraving = makeCanvasDecal('mat_engraving_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4B3618';
        ctx.fillRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = 14;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.lineWidth = 6;
        ctx.strokeRect(48, 48, w - 96, h - 96);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 76);
        ctx.lineTo(w * 0.74, h * 0.5);
        ctx.lineTo(w * 0.5, h - 76);
        ctx.lineTo(w * 0.26, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#2A7BFF';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF0B8';
        ctx.lineWidth = 5;
        ctx.stroke();
        for (const [sx, sy] of [[0.22, 0.22], [0.78, 0.22], [0.22, 0.78], [0.78, 0.78]]) {
            ctx.beginPath();
            ctx.arc(w * sx, h * sy, 14, 0, Math.PI * 2);
            ctx.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.42, alphaTest: 0.2 });

    const decalPlaque = makeCanvasDecal('mat_plinth_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2A14';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#E8BE63';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F7DC94';
        ctx.font = 'bold 48px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SAPPHIRE', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.44, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.metalFinish] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ring_band) matByName.mat_ring_band.color.set(p.metal);
        if (matByName.mat_ring_filigree) matByName.mat_ring_filigree.color.set(p.trim);
        if (matByName.mat_velvet_cushion) matByName.mat_velvet_cushion.color.set(p.velvet);
        if (matByName.mat_plinth_brass) matByName.mat_plinth_brass.color.set(p.brass);
        if (matByName.mat_sapphire_core) {
            matByName.mat_sapphire_core.color.set(g);
            setDayEmissive(matByName.mat_sapphire_core, g, 0.28);
            setNightEmissive(matByName.mat_sapphire_core, g, 1.35);
        }
    });

    // Comfort-fit rounded band cross-section (symmetric pill profile)
    const bandProfile = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        const rx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.78) * 0.5;
        const ry = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72) * 0.5;
        bandProfile.push([rx, ry]);
    }

    const evalBandWidthAt = (theta) => {
        const topFactor = Math.max(0, Math.sin(theta));
        return L.shankW * (0.94 + 0.52 * Math.pow(topFactor, 1.5));
    };
    const evalBandThickAt = (theta) => {
        const topFactor = Math.max(0, Math.sin(theta));
        return L.shankThick * (1.0 + 0.34 * Math.pow(topFactor, 1.4));
    };

    const ringPath = [];
    const ringStations = [];
    const segCount = 28;
    for (let i = 0; i < segCount; i++) {
        const t = i / segCount;
        const theta = -Math.PI * 0.5 + t * Math.PI * 2;
        ringPath.push([Math.cos(theta) * L.rRing, L.ringCenterY + Math.sin(theta) * L.rRing, 0]);
        ringStations.push({
            t,
            profile: bandProfile,
            scaleX: evalBandThickAt(theta),
            scaleY: evalBandWidthAt(theta)
        });
    }
    const shankGeo = bakeConvexEdgeHighlight(makeLoftSurface(ringPath, ringStations, {
        tubularSeg: 36, radialSeg: 12, closed: true, binormalHint: [0, 0, 1]
    }), 0.14, 0.3);
    animGroup.add(markNamedPart(makeMesh('ring_main_shank', shankGeo, matBand)));
    shankGeo.dispose();

    // Twin raised milgrain edge rails (front +Z and back -Z)
    for (const [sideTag, zSign] of [['front', 1], ['back', -1]]) {
        const railPts = [];
        const railR = [];
        for (let i = 0; i < 24; i++) {
            const theta = -Math.PI * 0.5 + (i / 24) * Math.PI * 2;
            const rOut = L.rRing + evalBandThickAt(theta) * 0.44;
            const zEdge = zSign * (evalBandWidthAt(theta) * 0.44);
            railPts.push([Math.cos(theta) * rOut, L.ringCenterY + Math.sin(theta) * rOut, zEdge]);
            railR.push(0.0068 * S);
        }
        const railGeo = makeTaperedTube(railPts, railR, 32, 8, { closed: true, profile: 'round' });
        animGroup.add(makeMesh(`ring_milgrain_rail_${sideTag}`, railGeo, matBand));
        railGeo.dispose();
    }

    // Recessed dark-niello outer engraving channel band
    const channelPts = [];
    for (let i = 0; i <= 24; i++) {
        const theta = -Math.PI * 1.18 + (i / 24) * Math.PI * 1.36;
        const rCh = L.rRing + evalBandThickAt(theta) * 0.47;
        channelPts.push([Math.cos(theta) * rCh, L.ringCenterY + Math.sin(theta) * rCh, 0]);
    }
    const channelGeo = makeTaperedTube(channelPts, 0.009 * S * L.bandWidth, 24, 6, {
        profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('ring_engraved_channel', channelGeo, matTrim)));
    channelGeo.dispose();

    // 10 sculpted 3D engraved chevron studs around lower & side outer hoop
    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.016 * S, 0.022 * S * L.bandWidth, 0.003 * S, 1, 2.2), 0.16, 0.3);
    for (let i = 0; i < 10; i++) {
        const theta = -Math.PI * 1.05 + (i / 9) * Math.PI * 1.10;
        const rS = L.rRing + evalBandThickAt(theta) * 0.50;
        const stud = makeMesh(`ring_engraved_stud_${i + 1}`, studGeo, matBand);
        stud.position.set(Math.cos(theta) * rS, L.ringCenterY + Math.sin(theta) * rS, 0);
        stud.rotation.z = theta;
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Left & right shoulder signet engraving plaques + mounted 256px filigree decals
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const shTheta = sgn > 0 ? Math.PI * 0.24 : Math.PI * 0.76;
        const rSh = L.rRing + evalBandThickAt(shTheta) * 0.46;
        const plaqueW = 0.014 * S;
        const plaqueH = 0.062 * S;
        const plaqueD = 0.064 * S * L.bandWidth;
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 2, 2.4), 0.14, 0.3);
        const plaque = makeMesh(`ring_shoulder_plaque_${sideTag}`, plaqueGeo, matBand);
        plaque.position.set(Math.cos(shTheta) * rSh, L.ringCenterY + Math.sin(shTheta) * rSh, 0);
        plaque.rotation.z = shTheta - (sgn > 0 ? 0 : Math.PI);
        animGroup.add(markNamedPart(plaque));
        plaqueGeo.dispose();

        mountSurfaceDecal(`ring_shoulder_decal_${sideTag}`, plaque, decalEngraving, [plaqueD * 0.78, plaqueH * 0.78], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: plaque
        });
    }

    // Royal cathedral bezel base gallery (watertight lathe)
    const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bezelBaseY - 0.018 * S],
        [L.rSapphire * 0.96, L.bezelBaseY - 0.016 * S],
        [L.rSapphire * 1.14, L.bezelBaseY + 0.006 * S],
        [L.rSapphire * 1.08, L.bezelBaseY + 0.022 * S],
        [L.rSapphire * 1.18, L.bezelBaseY + 0.036 * S],
        [L.rSapphire * 0.88, L.bezelBaseY + 0.036 * S],
        [L.rSapphire * 0.82, L.bezelBaseY + 0.012 * S],
        [0, L.bezelBaseY + 0.010 * S]
    ], 8), 0.18, 0.25);
    animGroup.add(markNamedPart(makeMesh('ring_bezel_gallery', galleryGeo, matBand)));
    galleryGeo.dispose();

    // Dark recessed bezel collar seat ring
    const seatGeo = makeLatheProfile([
        [0, L.bezelBaseY + 0.008 * S],
        [L.rSapphire * 0.92, L.bezelBaseY + 0.008 * S],
        [L.rSapphire * 0.96, L.bezelBaseY + 0.026 * S],
        [0, L.bezelBaseY + 0.026 * S]
    ], 8);
    animGroup.add(makeMesh('ring_bezel_seat', seatGeo, matTrim));
    seatGeo.dispose();

    // Front (+Z) & Back (-Z) bezel heraldic collar crests for 360-degree visual polish
    for (const [fTag, zSgn] of [['front', 1], ['back', -1]]) {
        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.3), 0.14, 0.3);
        const crest = makeMesh(`ring_bezel_crest_${fTag}`, crestGeo, matTrim);
        crest.position.set(0, L.bezelBaseY + 0.012 * S, zSgn * (L.rSapphire * 1.06));
        animGroup.add(crest);
        crestGeo.dispose();
    }

    // Core energy pivot holding the faceted octagonal royal sapphire
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });

    const rawSapphireGeo = makeLatheProfile([
        [0, -L.gemH * 0.44],
        [L.rSapphire * 0.58, -L.gemH * 0.22],
        [L.rSapphire, 0],
        [L.rSapphire * 0.96, L.gemH * 0.12],
        [L.rSapphire * 0.68, L.gemH * 0.48],
        [0, L.gemH * 0.50]
    ], 8);
    const sapphireGeo = bakeConvexEdgeHighlight(makeFaceted(rawSapphireGeo, true), 0.22, 0.22);
    corePivot.add(markNamedPart(makeMesh('ring_sapphire_gem', sapphireGeo, matSapphire)));
    sapphireGeo.dispose();

    // Outer translucent crystal facet coat for genuine sapphire depth
    const rawCoatGeo = makeLatheProfile([
        [0, -L.gemH * 0.40],
        [L.rSapphire * 1.04, 0],
        [L.rSapphire * 1.00, L.gemH * 0.13],
        [L.rSapphire * 0.71, L.gemH * 0.51],
        [0, L.gemH * 0.53]
    ], 8);
    const coatGeo = makeFaceted(rawCoatGeo, true);
    corePivot.add(makeMesh('ring_sapphire_crystal_coat', coatGeo, matCrystalCoat, false));
    coatGeo.dispose();

    // 6 sculpted cathedral prongs hugging outside sapphire girdle
    const tipGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rBase = L.rSapphire * 1.04;
        const rMid = L.rSapphire * 1.12;
        const rTip = L.rSapphire * 0.88;
        const prongPts = [
            [ca * rBase, L.bezelBaseY + 0.004 * S, sa * rBase],
            [ca * rMid, L.gemCenterY, sa * rMid],
            [ca * rMid * 0.98, L.gemCenterY + L.gemH * 0.24, sa * rMid * 0.98],
            [ca * rTip, L.gemCenterY + L.gemH * 0.42, sa * rTip]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.0085 * S, 0.0075 * S, 0.0068 * S, 0.0060 * S], 10, 6);
        animGroup.add(makeMesh(`ring_crown_prong_${i + 1}`, prongGeo, matBand));
        prongGeo.dispose();

        const tip = makeMesh(`ring_prong_tip_${i + 1}`, tipGeo, matBand);
        tip.position.set(ca * rTip, L.gemCenterY + L.gemH * 0.42, sa * rTip);
        animGroup.add(tip);
    }
    tipGeo.dispose();

    // Structure knob 1: Twin shoulder accent sapphires + filigree wing scrolls
    if (hasSideGems) {
        const sideGemRaw = makeLatheProfile([
            [0, -0.012 * S], [L.rSideGem, 0], [L.rSideGem * 0.65, 0.018 * S], [0, 0.020 * S]
        ], 6);
        const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(sideGemRaw, true), 0.20, 0.22);
        const sideCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.016 * S], [L.rSideGem * 1.24, -0.014 * S], [L.rSideGem * 1.28, 0.006 * S],
            [L.rSideGem * 0.98, 0.008 * S], [0, 0.002 * S]
        ], 8), 0.16, 0.25);

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const ang = sgn > 0 ? Math.PI * 0.36 : Math.PI * 0.64;
            const rPos = L.rRing + evalBandThickAt(ang) * 0.48;
            const gx = Math.cos(ang) * rPos;
            const gy = L.ringCenterY + Math.sin(ang) * rPos;
            const tiltZ = ang - Math.PI * 0.5;

            const cup = makeMesh(`ring_side_cup_${sideTag}`, sideCupGeo, matBand);
            cup.position.set(gx, gy, 0);
            cup.rotation.z = tiltZ;
            animGroup.add(cup);

            const sGem = makeMesh(`ring_side_sapphire_${sideTag}`, sideGemGeo, matSapphire);
            sGem.position.set(gx + Math.cos(ang) * 0.006 * S, gy + Math.sin(ang) * 0.006 * S, 0);
            sGem.rotation.z = tiltZ;
            animGroup.add(markNamedPart(sGem));

            for (const [zTag, zSgn] of [['front', 1], ['back', -1]]) {
                const zW = zSgn * (evalBandWidthAt(ang) * 0.42);
                const scrollPts = [
                    [sgn * L.rSapphire * 0.96, L.bezelBaseY + 0.012 * S, zSgn * L.rSapphire * 0.55],
                    [gx * 0.95, gy + 0.012 * S, zW * 0.92],
                    [gx * 1.06, gy - 0.022 * S, zW * 0.84]
                ];
                const scrollGeo = makeTaperedTube(scrollPts, [0.0065 * S, 0.0082 * S, 0.0055 * S], 10, 6);
                animGroup.add(makeMesh(`ring_filigree_scroll_${sideTag}_${zTag}`, scrollGeo, matTrim));
                scrollGeo.dispose();
            }
        }
        sideGemGeo.dispose();
        sideCupGeo.dispose();
    }

    // Structure knob 2: Sculpted velvet-cushioned brass display plinth
    if (hasVelvetStand) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rStand, 0],
            [L.rStand * 0.96, 0.024 * S],
            [L.rStand * 0.88, 0.030 * S],
            [L.rStand * 0.92, 0.056 * S],
            [L.rStand * 0.80, 0.060 * S],
            [L.rStand * 0.76, 0.042 * S],
            [0, 0.042 * S]
        ], 8), 0.16, 0.25);
        animGroup.add(markNamedPart(makeMesh('ring_plinth_base', plinthGeo, matPlinthBrass)));
        plinthGeo.dispose();

        const cushionGeo = makeRoundedBox(L.rStand * 1.38, 0.054 * S, L.rStand * 1.18, 0.022 * S, 3, 2.5);
        const cushion = makeMesh('ring_velvet_cushion', cushionGeo, matVelvet);
        cushion.position.set(0, 0.062 * S, 0);
        animGroup.add(markNamedPart(cushion));
        cushionGeo.dispose();

        // Dark velvet slot cradle where lower ring shank seats
        const cradleGeo = makeRoundedBox(L.rRing * 1.24, 0.018 * S, L.shankW * 1.22, 0.005 * S, 2, 2.3);
        const cradle = makeMesh('ring_velvet_cradle', cradleGeo, matTrim);
        cradle.position.set(0, L.standH - 0.004 * S, 0);
        animGroup.add(cradle);
        cradleGeo.dispose();

        // 4 brass corner feet around octagonal plinth
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.036 * S, 0.008 * S, 2, 2.4), 0.14, 0.3);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const foot = makeMesh(`ring_plinth_foot_${i + 1}`, footGeo, matPlinthBrass);
            foot.position.set(Math.cos(ang) * L.rStand * 0.88, 0.012 * S, Math.sin(ang) * L.rStand * 0.88);
            foot.rotation.y = ang;
            animGroup.add(foot);
        }
        footGeo.dispose();

        // Front brass nameplate with crisp canvas engraving decal
        const plateW = 0.118 * S;
        const plateH = 0.036 * S;
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.014 * S, 0.003 * S, 1, 2.2), 0.16, 0.3);
        const plate = makeMesh('ring_plinth_nameplate', plateGeo, matPlinthBrass);
        plate.position.set(0, 0.032 * S, L.rStand * 0.90);
        animGroup.add(markNamedPart(plate));
        plateGeo.dispose();

        mountSurfaceDecal('ring_plinth_nameplate_decal', plate, decalPlaque, [plateW * 0.88, plateH * 0.82], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: plate
        });
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sapphire_ring', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
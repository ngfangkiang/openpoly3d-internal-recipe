// Asset: bandage_cloth_roll | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'bandage_cloth_roll',
    name: 'Bandage Cloth Roll',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_heal'],
    sceneTags: ['bandage', 'cloth', 'roll', 'medical', 'heal', 'consumable', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'field_medic', 'arcane_herb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rollHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasSpareRollAndPin: { type: 'boolean', group: 'structure', default: true },
        hasUnfurledTail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Field Bandage',
            values: { colorway: 'classic_red', accentColor: '', rollHeight: 0.24, hasSpareRollAndPin: true, hasUnfurledTail: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Gauze Roll',
            values: { colorway: 'field_medic', accentColor: '', rollHeight: 0.18, hasSpareRollAndPin: false, hasUnfurledTail: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Apothecary Bundle',
            values: { colorway: 'classic_red', accentColor: '', rollHeight: 0.32, hasSpareRollAndPin: true, hasUnfurledTail: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Herbal Wrap',
            values: { colorway: 'arcane_herb', accentColor: '#00E5FF', rollHeight: 0.26, hasSpareRollAndPin: true, hasUnfurledTail: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Unrolled Field Strip',
            values: { colorway: 'field_medic', accentColor: '#FF9E2C', rollHeight: 0.22, hasSpareRollAndPin: false, hasUnfurledTail: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'field_medkit_case', 'herbal_salve_jar', 'tactical_supply_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'field_medic', 'arcane_herb'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rollHeight = clamp(options.rollHeight, 0.18, 0.32, 0.24);
    const hasSpareRollAndPin = options.hasSpareRollAndPin !== undefined ? Boolean(options.hasSpareRollAndPin) : true;
    const hasUnfurledTail = options.hasUnfurledTail !== undefined ? Boolean(options.hasUnfurledTail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, rollHeight, hasSpareRollAndPin, hasUnfurledTail, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_red: {
            cloth: '#F5EFE0',
            clothTrim: '#E6DBC5',
            band: '#C93B4B',
            bandTrim: '#FFF6E5',
            spool: '#B07D4F',
            hardware: '#D4A24C',
            twine: '#8C6239',
            emissive: '#FF5C72'
        },
        field_medic: {
            cloth: '#EBE6D3',
            clothTrim: '#D6CEB4',
            band: '#3B8C5A',
            bandTrim: '#F3ECD8',
            spool: '#8F643C',
            hardware: '#B8C4D0',
            twine: '#6E4B2B',
            emissive: '#FF9E2C'
        },
        arcane_herb: {
            cloth: '#EBF4EE',
            clothTrim: '#D2E4D9',
            band: '#2A7F8E',
            bandTrim: '#F0F9F5',
            spool: '#9C6B3F',
            hardware: '#D4A24C',
            twine: '#7C5A3B',
            emissive: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const glowHex = resolveHex(accentColor, pal.emissive);

    const L = strictLayout({
        S,
        rollH: rollHeight * S,
        rOuter: 0.118 * S,
        rBulge: 0.123 * S,
        rCore: 0.036 * S,
        rSpoolIn: 0.025 * S,
        rBand: 0.130 * S,
        rTrim: 0.135 * S,
        bandBotY: rollHeight * 0.25 * S,
        bandTopY: rollHeight * 0.75 * S,
        rMed: 0.044 * S,
        rSpare: 0.048 * S,
        spareLen: 0.125 * S
    });

    const matCloth = makeMat('mat_bandage_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matClothTrim = makeMat('mat_bandage_cloth_trim', 'secondary_trim', {
        color: pal.clothTrim,
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matBand = makeMat('mat_bandage_band', 'primary_surface', {
        color: pal.band,
        roughness: 0.52,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matBandTrim = makeMat('mat_bandage_band_trim', 'secondary_trim', {
        color: pal.bandTrim,
        roughness: 0.46,
        metalness: 0.04
    });
    const matSpool = makeMat('mat_bandage_spool', 'wood_natural', {
        color: pal.spool,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matHardware = makeMat('mat_bandage_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTwine = makeMat('mat_bandage_twine', 'wood_natural', {
        color: pal.twine,
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'woven_basket'
    });
    const matGem = makeMat('mat_bandage_vitality_gem', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.38 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.38,
        nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_bandage_emblem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;

        ctx.fillStyle = '#FFF9EE';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.band;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.band;
        const armW = w * 0.19;
        const armL = w * 0.52;
        ctx.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.05, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.42,
        metalness: 0.04,
        fallbackColor: pal.band
    });

    const matTagDecal = makeCanvasDecal('mat_bandage_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7EBD2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9C6B3F';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.band;
        ctx.fillRect(w * 0.44, h * 0.16, w * 0.12, h * 0.30);
        ctx.fillRect(w * 0.34, h * 0.25, w * 0.32, h * 0.12);
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STERILE', w * 0.5, h * 0.72, w * 0.78);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('+HP', w * 0.5, h * 0.88, w * 0.65);
    }, {
        size: 256,
        roughness: 0.74,
        metalness: 0.0,
        fallbackColor: '#F7EBD2'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const g = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_bandage_cloth) matByName.mat_bandage_cloth.color.set(p.cloth);
        if (matByName.mat_bandage_cloth_trim) matByName.mat_bandage_cloth_trim.color.set(p.clothTrim);
        if (matByName.mat_bandage_band) matByName.mat_bandage_band.color.set(p.band);
        if (matByName.mat_bandage_band_trim) matByName.mat_bandage_band_trim.color.set(p.bandTrim);
        if (matByName.mat_bandage_spool) matByName.mat_bandage_spool.color.set(p.spool);
        if (matByName.mat_bandage_hardware) matByName.mat_bandage_hardware.color.set(p.hardware);
        if (matByName.mat_bandage_twine) matByName.mat_bandage_twine.color.set(p.twine);
        if (matByName.mat_bandage_vitality_gem) {
            matByName.mat_bandage_vitality_gem.color.set(g);
            setDayEmissive(matByName.mat_bandage_vitality_gem, g, 0.22);
            setNightEmissive(matByName.mat_bandage_vitality_gem, g, 1.38);
        }
    });

    const evalRollOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.rollH));
        return L.rOuter + (L.rBulge - L.rOuter) * Math.sin(u * Math.PI);
    };

    // ---- 1. Primary Massing: Soft G2 Rolled Gauze Cylinder & Inner Spool ----
    const rollGeo = makeLatheProfile([
        [L.rCore, 0.008 * S],
        [L.rCore + 0.006 * S, 0],
        [L.rOuter - 0.010 * S, 0],
        [L.rOuter, 0.012 * S],
        [L.rBulge, L.rollH * 0.50],
        [L.rOuter, L.rollH - 0.012 * S],
        [L.rOuter - 0.010 * S, L.rollH],
        [L.rCore + 0.006 * S, L.rollH],
        [L.rCore, L.rollH - 0.008 * S],
        [L.rCore, 0.008 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('bandage_roll_body', rollGeo, matCloth)));
    rollGeo.dispose();

    const spoolGeo = makeLatheProfile([
        [0, 0.012 * S],
        [L.rSpoolIn, 0.012 * S],
        [L.rSpoolIn, L.rollH - 0.010 * S],
        [L.rCore + 0.004 * S, L.rollH - 0.010 * S],
        [L.rCore + 0.004 * S, 0.004 * S],
        [0, 0.004 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('bandage_inner_spool', spoolGeo, matSpool)));
    spoolGeo.dispose();

    const coreRimTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rSpoolIn - 0.001 * S, L.rollH - 0.014 * S],
        [L.rCore + 0.005 * S, L.rollH - 0.014 * S],
        [L.rCore + 0.005 * S, L.rollH - 0.004 * S],
        [L.rSpoolIn - 0.001 * S, L.rollH - 0.004 * S],
        [L.rSpoolIn - 0.001 * S, L.rollH - 0.014 * S]
    ], 16));
    animGroup.add(makeMesh('bandage_core_rim_top', coreRimTopGeo, matSpool));
    coreRimTopGeo.dispose();

    const coreRimBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rSpoolIn - 0.001 * S, 0.002 * S],
        [L.rCore + 0.005 * S, 0.002 * S],
        [L.rCore + 0.005 * S, 0.012 * S],
        [L.rSpoolIn - 0.001 * S, 0.012 * S],
        [L.rSpoolIn - 0.001 * S, 0.002 * S]
    ], 16));
    animGroup.add(makeMesh('bandage_core_rim_bot', coreRimBotGeo, matSpool));
    coreRimBotGeo.dispose();

    // Concentric wound cloth spiral ridges on top & bottom faces (reads crisp in top_down)
    const spiralSpecs = [
        { idx: 1, rStart: L.rCore + 0.016 * S, rEnd: L.rCore + 0.032 * S, yLift: 0.003 * S, turns: 1.15 },
        { idx: 2, rStart: L.rCore + 0.038 * S, rEnd: L.rCore + 0.056 * S, yLift: 0.005 * S, turns: 1.10 },
        { idx: 3, rStart: L.rCore + 0.062 * S, rEnd: L.rOuter - 0.010 * S, yLift: 0.002 * S, turns: 1.05 }
    ];
    for (const sp of spiralSpecs) {
        const pts = [];
        const steps = 18;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const ang = t * Math.PI * 2 * sp.turns + sp.idx * 1.1;
            const r = sp.rStart + (sp.rEnd - sp.rStart) * t;
            pts.push([Math.cos(ang) * r, L.rollH + sp.yLift * Math.sin(t * Math.PI), Math.sin(ang) * r]);
        }
        const coilGeo = makeTaperedTube(pts, 0.0065 * S, 18, 6, { profile: 'round' });
        animGroup.add(makeMesh(`bandage_spiral_top_${sp.idx}`, coilGeo, sp.idx === 2 ? matClothTrim : matCloth));
        coilGeo.dispose();
    }

    const botRingPts = [];
    for (let k = 0; k <= 16; k++) {
        const ang = (k / 16) * Math.PI * 2;
        const r = (L.rCore + L.rOuter) * 0.5;
        botRingPts.push([Math.cos(ang) * r, 0.004 * S, Math.sin(ang) * r]);
    }
    const botCoilGeo = makeTaperedTube(botRingPts, 0.005 * S, 16, 6, { profile: 'round', closed: true });
    animGroup.add(makeMesh('bandage_spiral_bot_1', botCoilGeo, matClothTrim));
    botCoilGeo.dispose();

    // Subtle outer gauze lap ridge along side so roll edge reads even when tail is hidden
    const lapPts = [];
    for (let k = 0; k <= 6; k++) {
        const t = k / 6;
        const y = 0.012 * S + t * (L.rollH - 0.024 * S);
        const r = evalRollOuterR(y) + 0.002 * S;
        const ang = 0.62 + t * 0.04;
        lapPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
    }
    const lapGeo = makeTaperedTube(lapPts, 0.006 * S, 8, 6, { profile: 'strap', aspect: 0.45 });
    animGroup.add(makeMesh('bandage_outer_lap_lip', lapGeo, matClothTrim));
    lapGeo.dispose();

    // ---- 2. Secondary Massing: Medical Belly Band, Piping Trims & Rear Seam ----
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rOuter - 0.004 * S, L.bandBotY],
        [L.rBand, L.bandBotY + 0.004 * S],
        [L.rBand + 0.002 * S, (L.bandBotY + L.bandTopY) * 0.5],
        [L.rBand, L.bandTopY - 0.004 * S],
        [L.rOuter - 0.004 * S, L.bandTopY],
        [L.rOuter - 0.004 * S, L.bandBotY]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('bandage_belly_band', bandGeo, matBand)));
    bandGeo.dispose();

    const trimBandH = 0.011 * S;
    for (const [suffix, yMid] of [['top', L.bandTopY - trimBandH * 0.3], ['bot', L.bandBotY + trimBandH * 0.3]]) {
        const tGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBand - 0.003 * S, yMid - trimBandH * 0.5],
            [L.rTrim, yMid - trimBandH * 0.32],
            [L.rTrim, yMid + trimBandH * 0.32],
            [L.rBand - 0.003 * S, yMid + trimBandH * 0.5],
            [L.rBand - 0.003 * S, yMid - trimBandH * 0.5]
        ], 24));
        animGroup.add(makeMesh(`bandage_band_trim_${suffix}`, tGeo, matBandTrim));
        tGeo.dispose();
    }

    // Back-3/4 Paper Seam Overlap + Adhesive Sealing Tapes (-Z)
    const bandH = L.bandTopY - L.bandBotY;
    const seamFlapGeo = makeRoundedBox(0.032 * S, bandH * 0.94, 0.010 * S, 0.003 * S, 1, 2.3);
    const seamFlap = makeMesh('bandage_rear_seam_flap', seamFlapGeo, matBandTrim);
    seamFlap.position.set(0, L.rollH * 0.5, -(L.rBand + 0.002 * S));
    animGroup.add(seamFlap);
    seamFlapGeo.dispose();

    const tapeGeo = makeRoundedBox(0.056 * S, 0.016 * S, 0.008 * S, 0.0025 * S, 1, 2.2);
    for (const [idx, yFrac, tilt] of [[1, 0.63, 0.05], [2, 0.37, -0.04]]) {
        const tape = makeMesh(`bandage_rear_tape_${idx}`, tapeGeo, matClothTrim);
        tape.position.set(0, L.rollH * yFrac, -(L.rBand + 0.005 * S));
        tape.rotation.z = tilt;
        animGroup.add(tape);
    }
    tapeGeo.dispose();

    // ---- 3. Front Hero Medical Medallion, Decal & Energy Core Gem ----
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMed, 0],
        [L.rMed, 0.012 * S],
        [L.rMed * 0.94, 0.016 * S],
        [0, 0.016 * S]
    ], 20));
    const medallion = markNamedPart(makeMesh('bandage_emblem_medallion', medGeo, matBandTrim));
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(0, L.rollH * 0.5, L.rBand - 0.002 * S);
    animGroup.add(medallion);
    medGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rMed * 0.88, 0.004 * S],
        [L.rMed * 1.12, 0.004 * S],
        [L.rMed * 1.12, 0.018 * S],
        [L.rMed * 0.90, 0.018 * S],
        [L.rMed * 0.88, 0.004 * S]
    ], 20));
    const bezel = makeMesh('bandage_emblem_bezel', bezelGeo, matHardware);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(0, L.rollH * 0.5, L.rBand - 0.002 * S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    mountSurfaceDecal('bandage_emblem_decal', medallion, matEmblemDecal, [L.rMed * 1.56, L.rMed * 1.56], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // Core pivot hosting the localized healing cabochon gem (<= 10% night emissive budget)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.rollH * 0.5 + L.rMed * 1.06, L.rBand + 0.008 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });
    const gemSettingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.017 * S, 0.007 * S], [0.011 * S, 0.010 * S], [0, 0.010 * S]
    ], 12));
    const gemSetting = makeMesh('bandage_gem_setting', gemSettingGeo, matHardware);
    gemSetting.rotation.x = Math.PI * 0.5;
    gemSetting.position.set(0, 0, -0.004 * S);
    corePivot.add(gemSetting);
    gemSettingGeo.dispose();

    const gemGeo = new THREE.SphereGeometry(0.011 * S, 12, 8);
    const gemMesh = markNamedPart(makeMesh('bandage_vitality_gem', gemGeo, matGem, false));
    gemMesh.scale.set(1.0, 1.0, 0.72);
    gemMesh.position.set(0, 0, 0.005 * S);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // ---- 4. Structure Knob A: Unfurled Bandage Cloth Tail ----
    if (hasUnfurledTail) {
        const tailPts = [
            [L.rOuter * 0.80, L.rollH * 0.34, L.rOuter * 0.42],
            [L.rOuter * 1.06, L.rollH * 0.24, L.rOuter * 0.54],
            [L.rOuter * 1.24, 0.036 * S, L.rOuter * 0.78],
            [L.rOuter * 1.32, 0.012 * S, L.rOuter * 1.12],
            [L.rOuter * 1.12, 0.011 * S, L.rOuter * 1.48],
            [L.rOuter * 0.74, 0.016 * S, L.rOuter * 1.66]
        ];
        const tailGeo = makeTaperedTube(tailPts, 0.044 * S, 22, 8, {
            profile: 'strap',
            aspect: 0.16,
            normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh('bandage_tail_strip', tailGeo, matCloth)));
        tailGeo.dispose();

        const hemGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.088 * S, 0.003 * S, 1, 2.2);
        const hem = makeMesh('bandage_tail_hem', hemGeo, matBandTrim);
        hem.position.set(L.rOuter * 0.74, 0.016 * S, L.rOuter * 1.66);
        hem.rotation.y = 0.44;
        animGroup.add(hem);
        hemGeo.dispose();

        const stitchGeo = makeRoundedBox(0.016 * S, 0.004 * S, 0.006 * S, 0.0015 * S, 1, 2.0);
        for (const [si, sx, sz] of [[1, 0.88, 1.58], [2, 1.02, 1.52]]) {
            const st = makeMesh(`bandage_tail_stitch_${si}`, stitchGeo, matBand);
            st.position.set(L.rOuter * sx, 0.018 * S, L.rOuter * sz);
            st.rotation.y = 0.46;
            animGroup.add(st);
        }
        stitchGeo.dispose();
    }

    // ---- 5. Structure Knob B: Brass Safety Pin, Twine Cord, Tag & Companion Mini Roll ----
    if (hasSpareRollAndPin) {
        // Twine cord wrapped diagonally across the upper/lower waist
        const twineGeo = wrapRibbonOnSurface(
            (y) => evalRollOuterR(y) + 0.009 * S,
            L.bandBotY - 0.018 * S,
            L.bandTopY + 0.018 * S,
            { turns: 1.05, samples: 28, thickness: 0.006 * S, width: 0.008 * S, startDeg: 135, profile: 'round' }
        );
        animGroup.add(makeMesh('bandage_twine_cord', twineGeo, matTwine));
        twineGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const knot = makeMesh('bandage_twine_knot', knotGeo, matTwine);
        knot.position.set(-L.rBand * 0.76, L.bandTopY + 0.012 * S, L.rBand * 0.72);
        animGroup.add(knot);
        knotGeo.dispose();

        // Hanging sterile parchment tag strictly outside max outer radius
        const tagGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.008 * S, 0.003 * S, 1, 2.2);
        const tagMesh = markNamedPart(makeMesh('bandage_label_tag', tagGeo, matClothTrim));
        const tagR = L.rTrim + 0.010 * S;
        const tagAng = Math.PI * 0.74;
        tagMesh.position.set(Math.cos(tagAng) * tagR, L.rollH * 0.52, Math.sin(tagAng) * tagR);
        tagMesh.rotation.set(0.06, -tagAng + Math.PI * 0.5, -0.08 + (rand() - 0.5) * 0.05);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('bandage_tag_decal', tagMesh, matTagDecal, [0.048 * S, 0.064 * S], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045
        });

        // Chunky stylized brass safety pin clipped onto upper-right front shoulder
        const pinGroup = new THREE.Group();
        pinGroup.name = 'bandage_safety_pin_grp';
        pinGroup.position.set(L.rOuter * 0.72, L.rollH - 0.016 * S, L.rOuter * 0.72);
        pinGroup.rotation.set(0.28, -0.68, -0.22);
        animGroup.add(pinGroup);

        const pinWirePts = [
            [-0.036 * S, 0.008 * S, 0.004 * S],
            [0.030 * S, 0.008 * S, 0.004 * S],
            [0.038 * S, 0.0, 0.004 * S],
            [0.030 * S, -0.009 * S, 0.004 * S],
            [-0.032 * S, -0.009 * S, 0.004 * S]
        ];
        const pinWireGeo = makeTaperedTube(pinWirePts, 0.0045 * S, 14, 6, { profile: 'round' });
        pinGroup.add(markNamedPart(makeMesh('bandage_pin_wire', pinWireGeo, matHardware)));
        pinWireGeo.dispose();

        const pinCoilGeo = new THREE.TorusGeometry(0.0095 * S, 0.0038 * S, 6, 12);
        const pinCoil = makeMesh('bandage_pin_coil', pinCoilGeo, matHardware);
        pinCoil.position.set(0.036 * S, 0.0, 0.004 * S);
        pinGroup.add(pinCoil);
        pinCoilGeo.dispose();

        const pinClaspGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.3);
        const pinClasp = makeMesh('bandage_pin_clasp', pinClaspGeo, matHardware);
        pinClasp.position.set(-0.036 * S, 0.0, 0.004 * S);
        pinGroup.add(pinClasp);
        pinClaspGeo.dispose();

        const pinRivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        const pinRivet = makeMesh('bandage_pin_rivet', pinRivetGeo, matBand);
        pinRivet.position.set(-0.036 * S, 0.0, 0.011 * S);
        pinGroup.add(pinRivet);
        pinRivetGeo.dispose();

        // Companion mini spare bandage roll resting flat on floor (-X, -Z) against main roll
        const spareGroup = new THREE.Group();
        spareGroup.name = 'spare_bandage_roll_grp';
        spareGroup.position.set(-(L.rOuter + L.rSpare * 0.84), L.rSpare, -L.rOuter * 0.34);
        spareGroup.rotation.set(0, 0.48, Math.PI * 0.5);
        animGroup.add(spareGroup);

        const spareBodyGeo = makeLatheProfile([
            [L.rSpare * 0.28, -L.spareLen * 0.48],
            [L.rSpare * 0.94, -L.spareLen * 0.50],
            [L.rSpare, -L.spareLen * 0.42],
            [L.rSpare * 1.03, 0],
            [L.rSpare, L.spareLen * 0.42],
            [L.rSpare * 0.94, L.spareLen * 0.50],
            [L.rSpare * 0.28, L.spareLen * 0.48],
            [L.rSpare * 0.28, -L.spareLen * 0.48]
        ], 18);
        spareGroup.add(markNamedPart(makeMesh('spare_roll_body', spareBodyGeo, matCloth)));
        spareBodyGeo.dispose();

        const spareSpoolGeo = makeLatheProfile([
            [0, -L.spareLen * 0.44],
            [L.rSpare * 0.32, -L.spareLen * 0.44],
            [L.rSpare * 0.32, L.spareLen * 0.44],
            [0, L.spareLen * 0.44]
        ], 12);
        spareGroup.add(makeMesh('spare_roll_spool', spareSpoolGeo, matSpool));
        spareSpoolGeo.dispose();

        const spareBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rSpare * 0.98, -L.spareLen * 0.22],
            [L.rSpare * 1.09, -L.spareLen * 0.20],
            [L.rSpare * 1.09, L.spareLen * 0.20],
            [L.rSpare * 0.98, L.spareLen * 0.22],
            [L.rSpare * 0.98, -L.spareLen * 0.22]
        ], 18));
        spareGroup.add(makeMesh('spare_roll_band', spareBandGeo, matBand));
        spareBandGeo.dispose();

        const spareCoilPts = [];
        for (let k = 0; k <= 12; k++) {
            const t = k / 12;
            const ang = t * Math.PI * 2.1;
            const r = L.rSpare * (0.42 + 0.44 * t);
            spareCoilPts.push([Math.cos(ang) * r, L.spareLen * 0.505, Math.sin(ang) * r]);
        }
        const spareCoilGeo = makeTaperedTube(spareCoilPts, 0.004 * S, 12, 6, { profile: 'round' });
        spareGroup.add(makeMesh('spare_roll_spiral', spareCoilGeo, matClothTrim));
        spareCoilGeo.dispose();
    }

    // ---- 6. Mandatory Socket & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.rollH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bandage_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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
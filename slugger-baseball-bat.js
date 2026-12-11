// Asset: slugger_baseball_bat | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi chunky baseball bat with cupped barrel, spiral grip wrap,
// toggleable reinforcement hardware, skinned wrist lanyard, and 512px barrel decal.

export const meta = {
    id: 'slugger_baseball_bat',
    name: 'Slugger Baseball Bat',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'blunt_impact'],
    sceneTags: ['weapon', 'baseball_bat', 'bat', 'sports', 'melee', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'ash_wood', options: ['ash_wood', 'pro_alloy', 'neon_slugger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        batLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.72, max: 1.04, step: 0.08 },
        barrelRadius: { type: 'number', group: 'proportion', default: 0.048, min: 0.040, max: 0.060, step: 0.004 },
        modStyle: { type: 'select', group: 'structure', default: 'classic_bands', options: ['classic_bands', 'riveted_collar', 'spiked_slugger'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Ash Slugger', values: { finish: 'ash_wood', accentColor: '', batLength: 0.88, barrelRadius: 0.048, modStyle: 'classic_bands', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Youth Alloy Bat', values: { finish: 'pro_alloy', accentColor: '', batLength: 0.72, barrelRadius: 0.040, modStyle: 'classic_bands', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Timber Masher', values: { finish: 'ash_wood', accentColor: '', batLength: 1.04, barrelRadius: 0.060, modStyle: 'riveted_collar', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Arcade Slugger', values: { finish: 'neon_slugger', accentColor: '#00E5FF', batLength: 0.92, barrelRadius: 0.052, modStyle: 'riveted_collar', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scrapyard Enforcer', values: { finish: 'pro_alloy', accentColor: '#FF9E2C', batLength: 0.84, barrelRadius: 0.056, modStyle: 'spiked_slugger', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['baseball_catcher_helmet', 'pitcher_leather_glove', 'home_plate_base_kit', 'dugout_equipment_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['ash_wood', 'pro_alloy', 'neon_slugger'], 'ash_wood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const batLength = clamp(options.batLength, 0.72, 1.04, 0.88);
    const barrelRadius = clamp(options.barrelRadius, 0.040, 0.060, 0.048);
    const modStyle = pick(options.modStyle, ['classic_bands', 'riveted_collar', 'spiked_slugger'], 'classic_bands');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, batLength, barrelRadius, modStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: finish === 'neon_slugger' ? 'epic' : 'rare' });

    const PALETTES = {
        ash_wood: {
            body: '#C8965A', bodyRough: 0.68, bodyMetal: 0.04, bodyHdrMetal: 0.08,
            grip: '#4B2E1E', band: '#C93B4B', metal: '#B8C4D0', darkMetal: '#3A414A',
            rubber: '#2A2F38', strap: '#C93B4B', glow: '#FF9E2C'
        },
        pro_alloy: {
            body: '#8F9AA8', bodyRough: 0.28, bodyMetal: 0.56, bodyHdrMetal: 0.90,
            grip: '#262B33', band: '#2F6FD6', metal: '#D4A24C', darkMetal: '#343A44',
            rubber: '#232830', strap: '#2F6FD6', glow: '#38BDF8'
        },
        neon_slugger: {
            body: '#2C3240', bodyRough: 0.34, bodyMetal: 0.48, bodyHdrMetal: 0.82,
            grip: '#1E222B', band: '#FF3B6B', metal: '#C4D0DC', darkMetal: '#222630',
            rubber: '#1A1E26', strap: '#FF3B6B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.ash_wood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        batLen: batLength * S,
        yKnobBot: -0.175 * S,
        yGripBot: -0.132 * S,
        yGripTop: 0.135 * S,
        yNeckTop: 0.33 * S,
        tipY: (batLength - 0.175) * S,
        rKnob: 0.036 * S,
        rHandle: 0.022 * S,
        rBarrel: barrelRadius * S,
        cupDepth: 0.022 * S
    });

    const evalBatRadius = (y) => {
        if (y <= L.yGripBot) return L.rHandle + (L.rKnob - L.rHandle) * 0.45;
        if (y <= L.yGripTop) {
            const t = (y - L.yGripBot) / (L.yGripTop - L.yGripBot);
            return L.rHandle * (1.0 + 0.06 * t);
        }
        if (y <= L.yNeckTop) {
            const t = (y - L.yGripTop) / (L.yNeckTop - L.yGripTop);
            const s = t * t * (3 - 2 * t);
            return L.rHandle * 1.06 + (L.rBarrel * 0.88 - L.rHandle * 1.06) * s;
        }
        if (y <= L.tipY - 0.045 * S) {
            const t = (y - L.yNeckTop) / Math.max(0.05 * S, (L.tipY - 0.045 * S) - L.yNeckTop);
            return L.rBarrel * (0.88 + 0.12 * Math.sin(Math.min(1, t) * Math.PI * 0.55));
        }
        return L.rBarrel * 0.96;
    };

    const matBody = makeMat('mat_bat_body', 'wood_natural', {
        color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal,
        hdrMetalness: pal.bodyHdrMetal, microKind: finish === 'ash_wood' ? 'wood' : 'metal',
        weathering: 'subtle'
    });
    const matGrip = makeMat('mat_bat_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matBand = makeMat('mat_bat_band', 'primary_surface', {
        color: pal.band, roughness: 0.42, metalness: 0.08
    });
    const matMetal = makeMat('mat_bat_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_bat_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_bat_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_bat_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_bat_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.finish] || PALETTES.ash_wood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bat_body) {
            matByName.mat_bat_body.color.set(p.body);
            setBasePbr(matByName.mat_bat_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
        }
        if (matByName.mat_bat_grip) matByName.mat_bat_grip.color.set(p.grip);
        if (matByName.mat_bat_band) matByName.mat_bat_band.color.set(p.band);
        if (matByName.mat_bat_metal) matByName.mat_bat_metal.color.set(p.metal);
        if (matByName.mat_bat_dark_metal) matByName.mat_bat_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_bat_rubber) matByName.mat_bat_rubber.color.set(p.rubber);
        if (matByName.mat_bat_strap) matByName.mat_bat_strap.color.set(p.strap);
        if (matByName.mat_bat_core) {
            matByName.mat_bat_core.color.set(g);
            setDayEmissive(matByName.mat_bat_core, g, 0.28);
            setNightEmissive(matByName.mat_bat_core, g, 1.45);
        }
    });

    // 1. Primary Sculpted Bat Body (Watertight Lathe with Pro Cupped End)
    const segRad = lodSeg(24, 16);
    const yMidBarrel = L.yNeckTop + (L.tipY - L.yNeckTop) * 0.45;
    const yUpperBarrel = L.tipY - 0.052 * S;
    const bodyProfile = [
        [0, L.yKnobBot],
        [L.rKnob * 0.72, L.yKnobBot],
        [L.rKnob * 0.96, L.yKnobBot + 0.008 * S],
        [L.rKnob, L.yKnobBot + 0.020 * S],
        [L.rKnob * 0.84, L.yKnobBot + 0.032 * S],
        [L.rHandle * 1.04, L.yGripBot],
        [L.rHandle, L.yGripBot + 0.020 * S],
        [L.rHandle * 1.03, 0],
        [L.rHandle * 1.06, L.yGripTop],
        [evalBatRadius(L.yGripTop + 0.05 * S), L.yGripTop + 0.05 * S],
        [evalBatRadius(L.yGripTop + 0.11 * S), L.yGripTop + 0.11 * S],
        [evalBatRadius(L.yNeckTop), L.yNeckTop],
        [evalBatRadius(yMidBarrel), yMidBarrel],
        [L.rBarrel, yUpperBarrel],
        [L.rBarrel * 0.96, L.tipY - 0.020 * S],
        [L.rBarrel * 0.84, L.tipY - 0.005 * S],
        [L.rBarrel * 0.74, L.tipY],
        [L.rBarrel * 0.62, L.tipY - 0.004 * S],
        [L.rBarrel * 0.48, L.tipY - L.cupDepth],
        [0, L.tipY - L.cupDepth]
    ];
    const bodyGeo = makeLatheProfile(bodyProfile, segRad, null, 38);
    const bodyMesh = markNamedPart(makeMesh('bat_body_lathe', bodyGeo, matBody));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // 2. Ergonomic Knob Bumper, Medallion & Spiral Grip Wrap
    const knobBumperGeo = makeLatheProfile([
        [L.rKnob * 0.88, L.yKnobBot + 0.006 * S],
        [L.rKnob * 1.07, L.yKnobBot + 0.011 * S],
        [L.rKnob * 1.08, L.yKnobBot + 0.022 * S],
        [L.rKnob * 0.90, L.yKnobBot + 0.028 * S]
    ], segRad);
    animGroup.add(markNamedPart(makeMesh('bat_knob_bumper', knobBumperGeo, matRubber)));
    knobBumperGeo.dispose();

    const knobCapR = L.rKnob * 0.66;
    const knobCapGeo = makeLatheProfile([
        [0, L.yKnobBot - 0.006 * S],
        [knobCapR * 0.92, L.yKnobBot - 0.006 * S],
        [knobCapR, L.yKnobBot - 0.002 * S],
        [knobCapR * 0.98, L.yKnobBot + 0.004 * S],
        [0, L.yKnobBot + 0.004 * S]
    ], lodSeg(18, 12));
    const knobCapMesh = markNamedPart(makeMesh('bat_knob_medallion', knobCapGeo, matMetal));
    animGroup.add(knobCapMesh);
    knobCapGeo.dispose();

    const gripTapeGeo = wrapRibbonOnSurface((y) => evalBatRadius(y), L.yGripBot + 0.008 * S, L.yGripTop - 0.008 * S, {
        turns: 7.5, samples: 84, thickness: 0.0055 * S, width: 0.026 * S, embed: 0.0018 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('bat_grip_tape', gripTapeGeo, matGrip)));
    gripTapeGeo.dispose();

    const botCollarGeo = makeLatheProfile([
        [L.rHandle * 0.95, L.yGripBot - 0.002 * S],
        [L.rHandle * 1.28, L.yGripBot + 0.002 * S],
        [L.rHandle * 1.26, L.yGripBot + 0.016 * S],
        [L.rHandle * 0.96, L.yGripBot + 0.019 * S]
    ], segRad);
    animGroup.add(makeMesh('bat_grip_collar_bot', botCollarGeo, matDarkMetal));
    botCollarGeo.dispose();

    const topCollarGeo = makeLatheProfile([
        [L.rHandle * 1.00, L.yGripTop - 0.014 * S],
        [L.rHandle * 1.32, L.yGripTop - 0.010 * S],
        [L.rHandle * 1.34, L.yGripTop + 0.008 * S],
        [L.rHandle * 1.04, L.yGripTop + 0.014 * S]
    ], segRad);
    animGroup.add(markNamedPart(makeMesh('bat_grip_collar_top', topCollarGeo, matBand)));
    topCollarGeo.dispose();

    const chokeRingGeo = makeLatheProfile([
        [L.rHandle * 1.02, L.yGripTop + 0.014 * S],
        [L.rHandle * 1.44, L.yGripTop + 0.020 * S],
        [L.rHandle * 1.44, L.yGripTop + 0.036 * S],
        [L.rHandle * 1.06, L.yGripTop + 0.042 * S]
    ], segRad);
    animGroup.add(makeMesh('bat_choke_ring', chokeRingGeo, matRubber));
    chokeRingGeo.dispose();

    // 3. Sculpted Neck Transition Ferrule & Side Balance Ribs
    const yNeckCollar = L.yNeckTop - 0.035 * S;
    const rNeckCollar = evalBatRadius(yNeckCollar);
    const neckPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        neckPts.push([Math.cos(a) * (rNeckCollar + 0.007 * S), Math.sin(a) * (rNeckCollar + 0.007 * S)]);
    }
    const neckFerruleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(neckPts, 0.034 * S, 0.005 * S, {
        axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.14);
    const neckFerrule = markNamedPart(makeMesh('bat_neck_ferrule', neckFerruleGeo, matMetal));
    neckFerrule.position.set(0, yNeckCollar, 0);
    animGroup.add(neckFerrule);
    neckFerruleGeo.dispose();

    for (const sx of [-1, 1]) {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.095 * S, 0.014 * S, 0.004 * S, 2, 2.4));
        const rib = makeMesh(`bat_neck_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matDarkMetal);
        const yRib = L.yGripTop + 0.095 * S;
        rib.position.set(sx * (evalBatRadius(yRib) + 0.001 * S), yRib, 0);
        rib.rotation.z = -sx * 0.08;
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // 4. Barrel Accent Bands, Back Sweet-Spot Plate & Cupped End Core
    const bandYs = [L.yNeckTop + 0.032 * S, yMidBarrel + 0.075 * S, yUpperBarrel - 0.012 * S];
    const bandHeights = [0.022 * S, 0.018 * S, 0.024 * S];
    const bandMats = [matBand, matMetal, matBand];
    const bandNames = ['bat_band_lower', 'bat_band_mid', 'bat_band_upper'];
    for (let i = 0; i < 3; i++) {
        const yB = bandYs[i];
        const hB = bandHeights[i];
        const rB = evalBatRadius(yB);
        const bGeo = makeLatheProfile([
            [rB - 0.002 * S, yB - hB * 0.5],
            [rB + 0.0055 * S, yB - hB * 0.34],
            [rB + 0.0060 * S, yB + hB * 0.34],
            [rB - 0.002 * S, yB + hB * 0.5]
        ], segRad);
        animGroup.add(makeMesh(bandNames[i], bGeo, bandMats[i]));
        bGeo.dispose();
    }

    const crownRingGeo = makeLatheProfile([
        [L.rBarrel * 0.68, L.tipY - 0.004 * S],
        [L.rBarrel * 0.88, L.tipY - 0.004 * S],
        [L.rBarrel * 0.90, L.tipY + 0.004 * S],
        [L.rBarrel * 0.72, L.tipY + 0.005 * S],
        [L.rBarrel * 0.64, L.tipY - 0.002 * S]
    ], segRad);
    animGroup.add(markNamedPart(makeMesh('bat_crown_ring', crownRingGeo, matMetal)));
    crownRingGeo.dispose();

    const cupLinerGeo = makeLatheProfile([
        [0, L.tipY - L.cupDepth - 0.002 * S],
        [L.rBarrel * 0.52, L.tipY - L.cupDepth - 0.002 * S],
        [L.rBarrel * 0.56, L.tipY - L.cupDepth + 0.006 * S],
        [0, L.tipY - L.cupDepth + 0.006 * S]
    ], lodSeg(18, 12));
    animGroup.add(makeMesh('bat_end_cup_liner', cupLinerGeo, matDarkMetal));
    cupLinerGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tipY - L.cupDepth + 0.011 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBarrel * 0.34, 0)));
    coreGemGeo.scale(1.0, 0.45, 1.0);
    corePivot.add(makeMesh('bat_core_medallion', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    // Back-3/4 sculpted sweet-spot plate so rear inspection is detailed
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 0.72, 0.088 * S, 0.016 * S, 0.005 * S, 2, 2.5));
    const backPlate = markNamedPart(makeMesh('bat_sweetspot_badge', backPlateGeo, matDarkMetal));
    backPlate.position.set(0, yMidBarrel - 0.015 * S, -(evalBatRadius(yMidBarrel) + 0.002 * S));
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    // Domed rivets around neck ferrule and upper barrel collar
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const rN = rNeckCollar + 0.006 * S;
        const rivN = makeMesh(`bat_neck_rivet_${i}`, rivetGeo, matDarkMetal);
        rivN.position.set(Math.cos(a) * rN, yNeckCollar, Math.sin(a) * rN);
        animGroup.add(rivN);

        const rU = evalBatRadius(bandYs[2]) + 0.005 * S;
        const rivU = makeMesh(`bat_crown_rivet_${i}`, rivetGeo, matMetal);
        rivU.position.set(Math.cos(a) * rU, bandYs[2], Math.sin(a) * rU);
        animGroup.add(rivU);
    }
    rivetGeo.dispose();

    // 5. Structural Variant Hardware (modStyle)
    if (modStyle === 'riveted_collar' || modStyle === 'spiked_slugger') {
        const ySleeve = yMidBarrel + 0.005 * S;
        const rSleeve = evalBatRadius(ySleeve);
        const sleeveH = modStyle === 'spiked_slugger' ? 0.19 * S : 0.12 * S;
        const sleeveGeo = makeLatheProfile([
            [rSleeve - 0.002 * S, ySleeve - sleeveH * 0.5],
            [rSleeve + 0.008 * S, ySleeve - sleeveH * 0.44],
            [rSleeve + 0.009 * S, ySleeve + sleeveH * 0.44],
            [rSleeve - 0.002 * S, ySleeve + sleeveH * 0.5]
        ], segRad);
        animGroup.add(markNamedPart(makeMesh('bat_armor_sleeve', sleeveGeo, matDarkMetal)));
        sleeveGeo.dispose();

        for (const sx of [-1, 1]) {
            const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.026 * S, 0.005 * S, 2, 2.5));
            const lug = makeMesh(`bat_clamp_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
            lug.position.set(sx * (rSleeve + 0.008 * S), ySleeve, 0);
            animGroup.add(lug);
            lugGeo.dispose();

            const pipGeo = makeRoundedBox(0.008 * S, 0.018 * S, 0.012 * S, 0.002 * S, 2, 2.4);
            const pip = makeMesh(`bat_clamp_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matCore, false);
            pip.position.set(sx * (rSleeve + 0.018 * S), ySleeve, 0);
            animGroup.add(pip);
            pipGeo.dispose();
        }
    }

    if (modStyle === 'riveted_collar') {
        const ySleeve = yMidBarrel + 0.005 * S;
        const rSleeve = evalBatRadius(ySleeve);
        const boltGeo = makeLatheProfile([
            [0, 0], [0.007 * S, 0], [0.007 * S, 0.009 * S],
            [0.010 * S, 0.010 * S], [0.009 * S, 0.016 * S], [0, 0.017 * S]
        ], 6);
        for (const dy of [-0.038 * S, 0.038 * S]) {
            for (let i = 0; i < 4; i++) {
                const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
                const bolt = makeMesh(`bat_collar_bolt_${dy > 0 ? 'u' : 'd'}_${i}`, boltGeo, matMetal);
                bolt.position.set(Math.cos(a) * (rSleeve + 0.005 * S), ySleeve + dy, Math.sin(a) * (rSleeve + 0.005 * S));
                bolt.rotation.z = -Math.PI * 0.5;
                bolt.rotation.y = -a;
                animGroup.add(bolt);
            }
        }
        boltGeo.dispose();
    } else if (modStyle === 'spiked_slugger') {
        const yWireBot = yMidBarrel - 0.085 * S;
        const yWireTop = yMidBarrel + 0.095 * S;
        const wireGeo = wrapRibbonOnSurface((y) => evalBatRadius(y) + 0.007 * S, yWireBot, yWireTop, {
            turns: 4.0, samples: 64, thickness: 0.0065 * S, width: 0.0085 * S, embed: 0.001 * S, profile: 'round'
        });
        animGroup.add(markNamedPart(makeMesh('bat_coiled_wire', wireGeo, matMetal)));
        wireGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.010 * S, 0.008 * S],
            [0.006 * S, 0.022 * S], [0.0025 * S, 0.028 * S], [0, 0.030 * S]
        ], 6));
        const studRows = [yMidBarrel - 0.055 * S, yMidBarrel + 0.005 * S, yMidBarrel + 0.065 * S];
        for (let r = 0; r < studRows.length; r++) {
            const yR = studRows[r];
            const rad = evalBatRadius(yR) + 0.006 * S;
            for (let i = 0; i < 4; i++) {
                const a = (i / 4) * Math.PI * 2 + (r % 2) * (Math.PI / 4);
                const stud = makeMesh(`bat_impact_stud_${r}_${i}`, studGeo, matMetal);
                stud.position.set(Math.cos(a) * rad, yR, Math.sin(a) * rad);
                stud.rotation.z = -Math.PI * 0.5;
                stud.rotation.y = -a;
                animGroup.add(stud);
            }
        }
        studGeo.dispose();
    } else {
        // Classic pro-league brass balance trim studs
        const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const rad = evalBatRadius(bandYs[1]) + 0.0055 * S;
            const sMesh = makeMesh(`bat_balance_stud_${i}`, studGeo, matBand);
            sMesh.position.set(Math.cos(a) * rad, bandYs[1], Math.sin(a) * rad);
            animGroup.add(sMesh);
        }
        studGeo.dispose();
    }

    // 6. Skinned Wrist Lanyard on Knob Eyelet
    const eyeletGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const eyelet = markNamedPart(makeMesh('bat_pommel_eyelet', eyeletGeo, matMetal));
    eyelet.position.set(0, L.yKnobBot - 0.010 * S, 0);
    animGroup.add(eyelet);
    eyeletGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.yKnobBot - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const wristStrap = makeSkinnedTube('bat_wrist_strap', [
        [0, 0, 0],
        [0.010 * S, -0.055 * S, -0.008 * S],
        [0.016 * S, -0.115 * S, -0.012 * S],
        [0.006 * S, -0.135 * S, -0.006 * S]
    ], [0.009 * S, 0.012 * S, 0.010 * S, 0.006 * S], matStrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
    });
    for (const b of wristStrap.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }
    const claspGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.4);
    const clasp = makeMesh('bat_strap_clasp', claspGeo, matDarkMetal);
    clasp.position.set(0.002 * S, -0.016 * S, -0.002 * S);
    wristStrap.bones[0].add(clasp);
    claspGeo.dispose();

    // 7. 512px Barrel Brand Decal (+Z) & Circular Knob Stamp (-Y)
    const barrelDecalMat = makeCanvasDecal('mat_bat_logo_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.band;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.fillRect(30, 30, w - 60, h - 60);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRO', w * 0.5, h * 0.34, w * 0.78);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.fillText('SLUGGER', w * 0.5, h * 0.66, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.12 });
    mountSurfaceDecal('bat_barrel_logo_decal', bodyMesh, barrelDecalMat, [L.rBarrel * 1.18, 0.088 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, (yMidBarrel - (L.yKnobBot + L.tipY) * 0.5) - 0.03 * S],
        conformToSurface: 'auto',
        parent: animGroup
    });

    const knobStampMat = makeCanvasDecal('mat_bat_knob_stamp', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 84px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('34"', w * 0.5, h * 0.52, w * 0.64);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25, clipCircle: true });
    mountSurfaceDecal('bat_knob_stamp_decal', knobCapMesh, knobStampMat, [knobCapR * 1.65, knobCapR * 1.65], {
        face: '-y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 8. Standard Sockets & Capsule Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.092 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bat_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
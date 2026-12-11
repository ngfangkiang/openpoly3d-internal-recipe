// Asset: ration_mre_pouch | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stand-up retort MRE field ration pouch with gusseted base, heat-seal header, conformed 512px labels, elastic strap, optional side utensil/heater kit & carabiner clip.
// Rig: handheld_showcase | Pivot: bottom-center (auto-bottom) | Faces +Z

export const meta = {
    id: 'ration_mre_pouch',
    name: 'Ration MRE Pouch',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'field_ration'],
    sceneTags: ['ration', 'mre', 'pouch', 'food', 'survival', 'military', 'pickup', 'consumable', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        menuVariant: { type: 'select', group: 'style', default: 'tan_field', options: ['tan_field', 'olive_tactical', 'arctic_white', 'hazard_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pouchFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasFieldUtensilKit: { type: 'boolean', group: 'structure', default: true },
        hasCarabinerClip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Field MRE',
            values: { menuVariant: 'tan_field', accentColor: '', pouchFullness: 1.0, hasFieldUtensilKit: true, hasCarabinerClip: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Ration Packet',
            values: { menuVariant: 'olive_tactical', accentColor: '', pouchFullness: 0.75, hasFieldUtensilKit: false, hasCarabinerClip: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Full-Kit Heavy Ration',
            values: { menuVariant: 'tan_field', accentColor: '#E69A28', pouchFullness: 1.25, hasFieldUtensilKit: true, hasCarabinerClip: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Active Thermal Heater',
            values: { menuVariant: 'olive_tactical', accentColor: '#00E5FF', pouchFullness: 1.05, hasFieldUtensilKit: true, hasCarabinerClip: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emergency Rescue Ration',
            values: { menuVariant: 'hazard_orange', accentColor: '', pouchFullness: 0.90, hasFieldUtensilKit: false, hasCarabinerClip: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_canteen_flask', 'field_medkit_case', 'camping_ration_tin', 'survival_utility_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const menuVariant = pick(options.menuVariant, ['tan_field', 'olive_tactical', 'arctic_white', 'hazard_orange'], 'tan_field');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pouchFullness = clamp(options.pouchFullness, 0.75, 1.25, 1.0);
    const hasFieldUtensilKit = options.hasFieldUtensilKit !== undefined ? Boolean(options.hasFieldUtensilKit) : true;
    const hasCarabinerClip = options.hasCarabinerClip !== undefined ? Boolean(options.hasCarabinerClip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ menuVariant, accentColor, pouchFullness, hasFieldUtensilKit, hasCarabinerClip, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        tan_field: {
            foil: '#B8986E',
            crimp: '#9A7C55',
            band: '#3B362E',
            metal: '#5A626D',
            clipGate: '#D4A24C',
            spork: '#6C6453',
            thermal: '#FF9E2C',
            labelBg: '#E6D5B8',
            labelInk: '#26211B',
            menuCode: 'MENU 09 · BEEF STEW',
            kcal: '1250 KCAL'
        },
        olive_tactical: {
            foil: '#5E6E4E',
            crimp: '#48563B',
            band: '#2A2F28',
            metal: '#4C535C',
            clipGate: '#C9963E',
            spork: '#4A5240',
            thermal: '#44E588',
            labelBg: '#CFD6C3',
            labelInk: '#1D241B',
            menuCode: 'MENU 14 · FIELD CHILI',
            kcal: '1320 KCAL'
        },
        arctic_white: {
            foil: '#DCE4EC',
            crimp: '#B6C2CE',
            band: '#35404E',
            metal: '#8A98A8',
            clipGate: '#2F6FD6',
            spork: '#667585',
            thermal: '#00E5FF',
            labelBg: '#F4F8FC',
            labelInk: '#1C2633',
            menuCode: 'MENU 22 · COLD WEATHER',
            kcal: '1540 KCAL'
        },
        hazard_orange: {
            foil: '#D86B2B',
            crimp: '#B0521D',
            band: '#2B2E34',
            metal: '#646D78',
            clipGate: '#F2C14E',
            spork: '#464C54',
            thermal: '#FFB833',
            labelBg: '#FFF2DC',
            labelInk: '#2B1B12',
            menuCode: 'SAR-01 · EMERGENCY',
            kcal: '1400 KCAL'
        }
    };
    const pal = PALETTES[menuVariant] || PALETTES.tan_field;
    const thermalHex = resolveHex(accentColor, pal.thermal);

    const L = strictLayout({
        S,
        pouchW: 0.28 * S,
        bodyH: 0.34 * S,
        flapH: 0.068 * S,
        totalH: 0.408 * S,
        bellyHalfD: 0.068 * S * pouchFullness,
        gussetH: 0.024 * S,
        bandY: 0.34 * 0.34 * S,
        bandH: 0.036 * S,
        rValve: 0.017 * S,
        rGrommet: 0.013 * S,
        rSauce: 0.016 * S,
        rCarabiner: 0.0052 * S,
        pouchFullness,
        hasFieldUtensilKit,
        hasCarabinerClip
    });

    const evalHalfW = (u) => {
        const t = Math.max(0, Math.min(1, u));
        return L.pouchW * (0.47 + 0.035 * Math.sin(t * Math.PI) - 0.012 * t * t);
    };
    const evalHalfD = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const puff = Math.sin(Math.pow(t, 0.72) * Math.PI);
        const base = 0.58 * (1 - t) * (1 - t);
        const topPinch = 0.14 * t * t;
        return L.bellyHalfD * Math.max(0.14, base + 0.88 * puff + topPinch);
    };

    const makeSuperellipse2D = (rx, rz, nExp = 2.6, pts = 16) => {
        const out = [];
        for (let i = 0; i < pts; i++) {
            const a = (i / pts) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const x = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / nExp) * rx;
            const y = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / nExp) * rz;
            out.push([x, y]);
        }
        return out;
    };

    const matFoil = makeMat('mat_mre_foil', 'primary_surface', {
        color: pal.foil,
        roughness: 0.44,
        metalness: 0.14,
        hdrMetalness: 0.28,
        microKind: 'cloth_fold',
        normalScale: 0.35,
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCrimp = makeMat('mat_mre_crimp', 'secondary_trim', {
        color: pal.crimp,
        roughness: 0.62,
        metalness: 0.10,
        hdrMetalness: 0.20,
        microKind: 'knurled_grip',
        normalScale: 0.45,
        aoMode: 'warm'
    });
    const matBand = makeMat('mat_mre_band', 'cloth_accent', {
        color: pal.band,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'rubber',
        normalScale: 0.40
    });
    const matMetal = makeMat('mat_mre_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matClipGate = makeMat('mat_mre_clip_gate', 'metal_hardware', {
        color: pal.clipGate,
        roughness: 0.24,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matSpork = makeMat('mat_mre_spork', 'secondary_trim', {
        color: pal.spork,
        roughness: 0.54,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matSauceGlass = makeMat('mat_mre_sauce', 'organic_skin', {
        color: '#C92B24',
        roughness: 0.14,
        metalness: 0.08,
        clearcoat: 0.65,
        clearcoatRoughness: 0.12
    });
    const matSauceCap = makeMat('mat_mre_sauce_cap', 'cloth_accent', {
        color: '#2F6F42',
        roughness: 0.72,
        metalness: 0.02
    });
    const matHeaterPacket = makeMat('mat_mre_heater_pkt', 'secondary_trim', {
        color: '#CFC8B8',
        roughness: 0.76,
        metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matThermalCore = makeMat('mat_mre_thermal_core', 'emissive_core', {
        color: thermalHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: thermalHex,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: thermalHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: thermalHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_mre_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 16;
        ctx.fillStyle = pal.labelBg;
        ctx.beginPath();
        ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 24);
        ctx.fill();

        ctx.strokeStyle = pal.labelInk;
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.fillStyle = pal.labelInk;
        ctx.fillRect(pad + 18, pad + 18, w - (pad + 18) * 2, 66);

        ctx.fillStyle = pal.labelBg;
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MEAL READY-TO-EAT', w * 0.5, pad + 52, w - 96);

        ctx.fillStyle = thermalHex;
        ctx.fillRect(pad + 18, pad + 98, w - (pad + 18) * 2, 24);

        ctx.fillStyle = pal.labelInk;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText(pal.menuCode, w * 0.5, pad + 162, w - 88);

        ctx.font = 'bold 26px monospace';
        ctx.fillText(`NET WT 227G  ·  ${pal.kcal}`, w * 0.5, pad + 214, w - 88);

        ctx.strokeStyle = pal.labelInk;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(pad + 28, pad + 248);
        ctx.lineTo(w - pad - 28, pad + 248);
        ctx.stroke();

        const bx0 = pad + 42;
        const by0 = pad + 266;
        const barWidths = [6, 12, 4, 8, 14, 4, 6, 10, 4, 12, 6, 4, 10, 8, 4, 14, 6, 8, 4, 10, 6];
        let cx = bx0;
        for (let i = 0; i < barWidths.length; i++) {
            if (cx + barWidths[i] > w - pad - 42) break;
            if (i % 2 === 0) ctx.fillRect(cx, by0, barWidths[i], 58);
            cx += barWidths[i] + 5;
        }

        ctx.font = 'bold 20px monospace';
        ctx.fillText('LOT 26-09B · FLAMELESS HEATER READY', w * 0.5, h - pad - 34, w - 88);
    }, { width: 512, height: 420, roughness: 0.68, metalness: 0.02 });

    const matBackDecal = makeCanvasDecal('mat_mre_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 18;
        ctx.fillStyle = pal.labelBg;
        ctx.beginPath();
        ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 20);
        ctx.fill();

        ctx.strokeStyle = pal.labelInk;
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.fillStyle = pal.labelInk;
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('NUTRITION & PREP', pad + 24, pad + 44, w - 88);

        ctx.lineWidth = 4;
        for (let r = 0; r < 4; r++) {
            const ly = pad + 82 + r * 44;
            ctx.beginPath();
            ctx.moveTo(pad + 24, ly);
            ctx.lineTo(w - pad - 24, ly);
            ctx.stroke();
        }
        ctx.font = 'bold 22px monospace';
        ctx.fillText('PROTEIN  42G   CARBS  148G', pad + 24, pad + 104, w - 88);
        ctx.fillText('SODIUM  980MG  VIT-C  120%', pad + 24, pad + 148, w - 88);
        ctx.fillText('1. TEAR NOTCH  2. ADD 30ML H2O', pad + 24, pad + 192, w - 88);
        ctx.fillText('3. WAIT 10 MIN · SERVE HOT', pad + 24, pad + 236, w - 88);

        ctx.fillStyle = thermalHex;
        ctx.fillRect(pad + 24, h - pad - 68, w - (pad + 24) * 2, 16);
        ctx.fillStyle = pal.labelInk;
        ctx.font = 'bold 19px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('FIELD INSPECTION PASSED · SEALED', w * 0.5, h - pad - 32, w - 88);
    }, { width: 512, height: 360, roughness: 0.72, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.menuVariant] || PALETTES.tan_field;
        const glow = rHex(applied.accentColor, p.thermal);
        if (matByName.mat_mre_foil) matByName.mat_mre_foil.color.set(p.foil);
        if (matByName.mat_mre_crimp) matByName.mat_mre_crimp.color.set(p.crimp);
        if (matByName.mat_mre_band) matByName.mat_mre_band.color.set(p.band);
        if (matByName.mat_mre_metal) matByName.mat_mre_metal.color.set(p.metal);
        if (matByName.mat_mre_clip_gate) matByName.mat_mre_clip_gate.color.set(p.clipGate);
        if (matByName.mat_mre_spork) matByName.mat_mre_spork.color.set(p.spork);
        if (matByName.mat_mre_thermal_core) {
            matByName.mat_mre_thermal_core.color.set(glow);
            setDayEmissive(matByName.mat_mre_thermal_core, glow, 0.22);
            setNightEmissive(matByName.mat_mre_thermal_core, glow, 1.35);
        }
    });

    // 1. Primary Stand-Up Gusseted Pouch Body
    const stationU = [0.0, 0.14, 0.34, 0.58, 0.80, 0.94, 1.0];
    const pathPts = stationU.map((u) => [0, 0.012 * S + u * (L.bodyH - 0.012 * S), 0]);
    const stations = stationU.map((u) => ({
        t: u,
        profile: makeSuperellipse2D(evalHalfW(u), evalHalfD(u), u > 0.85 ? 2.2 : 2.8, 18),
        scaleX: 1,
        scaleY: 1
    }));
    const pouchGeo = makeLoftSurface(pathPts, stations, {
        tubularSeg: 16,
        radialSeg: 18,
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    const pouchMesh = markNamedPart(makeMesh('mre_pouch_body', pouchGeo, matFoil));
    animGroup.add(pouchMesh);
    pouchGeo.dispose();

    // Bottom stand-up gusset base + corner ears
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pouchW * 0.92, L.gussetH, L.bellyHalfD * 1.18, 0.007 * S, 2, 2.3));
    const gussetMesh = markNamedPart(makeMesh('mre_bottom_gusset', gussetGeo, matCrimp));
    gussetMesh.position.set(0, L.gussetH * 0.5, 0);
    animGroup.add(gussetMesh);
    gussetGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.2));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const ear = makeMesh(`mre_gusset_ear_${side}`, earGeo, matCrimp);
        ear.position.set(sgn * (L.pouchW * 0.465), 0.014 * S, 0);
        ear.rotation.z = sgn * 0.22;
        animGroup.add(ear);
    }
    earGeo.dispose();

    // 2. Top Heat-Seal Header Flap, Side Seams, Crimp Ribs, Tear Notches & Zip Seal
    const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pouchW * 0.985, L.flapH + 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.2));
    const flapMesh = markNamedPart(makeMesh('mre_top_crimp_flap', flapGeo, matCrimp));
    flapMesh.position.set(0, L.bodyH + L.flapH * 0.5 - 0.007 * S, 0);
    animGroup.add(flapMesh);
    flapGeo.dispose();

    const sideSeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH - 0.016 * S, 0.011 * S, 0.003 * S, 1, 2.2));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const seam = makeMesh(`mre_side_seam_${side}`, sideSeamGeo, matCrimp);
        seam.position.set(sgn * (L.pouchW * 0.492), 0.018 * S + (L.bodyH - 0.016 * S) * 0.5, 0);
        animGroup.add(seam);
    }
    sideSeamGeo.dispose();

    const crimpRibGeo = makeRoundedBox(L.pouchW * 0.92, 0.0048 * S, 0.0045 * S, 0.0018 * S, 1, 2.2);
    for (const [sideTag, zSgn] of [['f', 1], ['b', -1]]) {
        for (let r = 0; r < 2; r++) {
            const rib = makeMesh(`mre_crimp_rib_${sideTag}${r + 1}`, crimpRibGeo, matFoil);
            rib.position.set(0, L.totalH - (0.012 + r * 0.011) * S, zSgn * 0.0072 * S);
            animGroup.add(rib);
        }
    }
    crimpRibGeo.dispose();

    const notchGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.018 * S, 0.002 * S, 1, 2.2);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const notch = makeMesh(`mre_tear_notch_${side}`, notchGeo, matBand);
        notch.position.set(sgn * (L.pouchW * 0.494), L.bodyH + 0.016 * S, 0);
        animGroup.add(notch);
    }
    notchGeo.dispose();

    const zipHalfD = evalHalfD(0.95);
    const zipGeo = makeRoundedBox(L.pouchW * 0.88, 0.007 * S, 0.007 * S, 0.0025 * S, 1, 2.2);
    for (const [sideTag, zSgn] of [['front', 1], ['back', -1]]) {
        const zip = makeMesh(`mre_zip_seal_${sideTag}`, zipGeo, matCrimp);
        zip.position.set(0, L.bodyH - 0.012 * S, zSgn * (zipHalfD + 0.0015 * S));
        animGroup.add(zip);
    }
    zipGeo.dispose();

    // 3. Elastic Waist Retention Band + Front Tactical Buckle + Back Stitch Patch
    const bandHalfW = evalHalfW(0.34);
    const bandHalfD = evalHalfD(0.34);
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        bandHalfW * 2 + 0.015 * S,
        L.bandH,
        bandHalfD * 2 + 0.015 * S,
        0.012 * S,
        2,
        2.5
    ));
    const bandMesh = markNamedPart(makeMesh('mre_retention_band', bandGeo, matBand));
    bandMesh.position.set(0, L.bandY, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bandH + 0.010 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    const buckleMesh = markNamedPart(makeMesh('mre_band_buckle', buckleGeo, matMetal));
    buckleMesh.position.set(0, L.bandY, bandHalfD + 0.009 * S);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const buckleBarGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const buckleBar = makeMesh('mre_band_buckle_bar', buckleBarGeo, matClipGate);
    buckleBar.position.set(0, L.bandY, bandHalfD + 0.016 * S);
    animGroup.add(buckleBar);
    buckleBarGeo.dispose();

    const backPatchGeo = makeRoundedBox(0.072 * S, L.bandH + 0.006 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const backPatch = makeMesh('mre_band_stitch_back', backPatchGeo, matCrimp);
    backPatch.position.set(0, L.bandY, -(bandHalfD + 0.006 * S));
    animGroup.add(backPatch);
    backPatchGeo.dispose();

    // 4. Upper-Right Front Thermal Heater Status Indicator (Localized Night Accent <= 10%)
    const indX = -L.pouchW * 0.28;
    const indY = L.bodyH + L.flapH * 0.34;
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.3));
    const bezelMesh = markNamedPart(makeMesh('mre_heater_bezel', bezelGeo, matMetal));
    bezelMesh.position.set(indX, indY, 0.008 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const indCoreGeo = makeRoundedBox(0.042 * S, 0.011 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const indCoreMesh = markNamedPart(makeMesh('mre_heater_indicator', indCoreGeo, matThermalCore, false));
    indCoreMesh.position.set(indX, indY, 0.0115 * S);
    animGroup.add(indCoreMesh);
    indCoreGeo.dispose();

    // 5. Back-3/4 Pressure-Release Steam Valve on Top Header Back
    const valveRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rValve, 0], [L.rValve, 0.006 * S], [L.rValve * 0.72, 0.009 * S], [0, 0.009 * S]
    ], 14));
    const valveRing = markNamedPart(makeMesh('mre_back_vent_ring', valveRingGeo, matMetal));
    valveRing.rotation.x = -Math.PI * 0.5;
    valveRing.position.set(-L.pouchW * 0.26, indY, -0.006 * S);
    animGroup.add(valveRing);
    valveRingGeo.dispose();

    const valveCapGeo = makeLatheProfile([
        [0, 0], [L.rValve * 0.52, 0], [L.rValve * 0.44, 0.006 * S], [0, 0.006 * S]
    ], 12);
    const valveCap = makeMesh('mre_back_vent_valve', valveCapGeo, matBand);
    valveCap.rotation.x = -Math.PI * 0.5;
    valveCap.position.set(-L.pouchW * 0.26, indY, -0.011 * S);
    animGroup.add(valveCap);
    valveCapGeo.dispose();

    // 6. Conformed Front & Back 512px Canvas Decals (Zero Occlusion, Cleanly Above Band)
    mountSurfaceDecal('mre_front_label_decal', pouchMesh, matFrontDecal, [L.pouchW * 0.68, L.bodyH * 0.45], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.052 * S],
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('mre_back_info_decal', pouchMesh, matBackDecal, [L.pouchW * 0.62, L.bodyH * 0.40], {
        face: '-z',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.052 * S],
        conformToSurface: 'auto'
    });

    // 7. Optional Field Utensil & Heater Kit (Side-Mounted Spork + Mini Hot-Sauce Vial + Lower-Back FRH Packet)
    if (L.hasFieldUtensilKit) {
        const tiltSauce = (rand() - 0.5) * 0.06;
        const tiltSpork = (rand() - 0.5) * 0.06;

        // Left Flank (+X): Elastic Loop + Glossy Mini Hot-Sauce Vial
        const loopLGeo = makeRoundedBox(0.036 * S, L.bandH * 0.84, L.rSauce * 2.35, 0.006 * S, 1, 2.3);
        const loopL = makeMesh('mre_side_loop_l', loopLGeo, matBand);
        loopL.position.set(bandHalfW + 0.016 * S, L.bandY, 0);
        animGroup.add(loopL);
        loopLGeo.dispose();

        const sauceX = bandHalfW + 0.024 * S;
        const sauceBaseY = L.bandY - 0.044 * S;
        const sauceBottleGeo = makeLatheProfile([
            [0, 0], [L.rSauce * 0.88, 0], [L.rSauce, 0.008 * S],
            [L.rSauce, 0.072 * S], [L.rSauce * 0.44, 0.098 * S],
            [L.rSauce * 0.44, 0.118 * S], [0, 0.118 * S]
        ], 14);
        const sauceBottle = markNamedPart(makeMesh('mre_sauce_bottle', sauceBottleGeo, matSauceGlass));
        sauceBottle.position.set(sauceX, sauceBaseY, 0);
        sauceBottle.rotation.z = tiltSauce;
        animGroup.add(sauceBottle);
        sauceBottleGeo.dispose();

        const sauceCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rSauce * 0.52, 0], [L.rSauce * 0.48, 0.022 * S], [0, 0.024 * S]
        ], 12));
        const sauceCap = makeMesh('mre_sauce_cap', sauceCapGeo, matSauceCap);
        sauceCap.position.set(sauceX - Math.sin(tiltSauce) * 0.112 * S, sauceBaseY + Math.cos(tiltSauce) * 0.112 * S, 0);
        sauceCap.rotation.z = tiltSauce;
        animGroup.add(sauceCap);
        sauceCapGeo.dispose();

        const sauceWrapGeo = makeLatheProfile([
            [L.rSauce * 0.98, 0.022 * S], [L.rSauce * 1.04, 0.024 * S],
            [L.rSauce * 1.04, 0.056 * S], [L.rSauce * 0.98, 0.058 * S]
        ], 14);
        const sauceWrap = makeMesh('mre_sauce_label_band', sauceWrapGeo, matHeaterPacket);
        sauceWrap.position.set(sauceX, sauceBaseY, 0);
        sauceWrap.rotation.z = tiltSauce;
        animGroup.add(sauceWrap);
        sauceWrapGeo.dispose();

        // Right Flank (-X): Elastic Loop + Tactical Polymer Field Spork
        const loopRGeo = makeRoundedBox(0.028 * S, L.bandH * 0.84, 0.026 * S, 0.005 * S, 1, 2.3);
        const loopR = makeMesh('mre_side_loop_r', loopRGeo, matBand);
        loopR.position.set(-(bandHalfW + 0.013 * S), L.bandY, 0);
        animGroup.add(loopR);
        loopRGeo.dispose();

        const sporkX = -(bandHalfW + 0.019 * S);
        const sporkHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.165 * S, 0.016 * S, 0.003 * S, 1, 2.3));
        const sporkHandle = markNamedPart(makeMesh('mre_spork_handle', sporkHandleGeo, matSpork));
        sporkHandle.position.set(sporkX, L.bandY + 0.036 * S, 0);
        sporkHandle.rotation.z = tiltSpork;
        animGroup.add(sporkHandle);
        sporkHandleGeo.dispose();

        const sporkBowlY = L.bandY + 0.132 * S;
        const sporkBowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, 0.044 * S, 0.032 * S, 0.005 * S, 2, 2.5));
        const sporkBowl = makeMesh('mre_spork_bowl', sporkBowlGeo, matSpork);
        sporkBowl.position.set(sporkX - Math.sin(tiltSpork) * 0.096 * S, sporkBowlY, 0);
        sporkBowl.rotation.z = tiltSpork;
        animGroup.add(sporkBowl);
        sporkBowlGeo.dispose();

        const tineGeo = makeRoundedBox(0.005 * S, 0.016 * S, 0.005 * S, 0.0015 * S, 1, 2.1);
        for (const [ti, tz] of [[1, -0.009], [2, 0], [3, 0.009]]) {
            const tine = makeMesh(`mre_spork_tine_${ti}`, tineGeo, matSpork);
            tine.position.set(sporkX - Math.sin(tiltSpork) * 0.120 * S, sporkBowlY + 0.025 * S, tz * S);
            tine.rotation.z = tiltSpork;
            animGroup.add(tine);
        }
        tineGeo.dispose();

        // Lower-Back (-Z): Flameless Ration Heater (FRH) Packet tucked below back decal
        const frhGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.3));
        const frhMesh = markNamedPart(makeMesh('mre_frh_packet', frhGeo, matHeaterPacket));
        frhMesh.position.set(0, L.bandY - 0.010 * S, -(bandHalfD + 0.009 * S));
        animGroup.add(frhMesh);
        frhGeo.dispose();

        const frhStripGeo = makeRoundedBox(0.074 * S, 0.009 * S, 0.006 * S, 0.002 * S, 1, 2.1);
        const frhStrip = makeMesh('mre_frh_thermal_strip', frhStripGeo, matThermalCore, false);
        frhStrip.position.set(0, L.bandY - 0.032 * S, -(bandHalfD + 0.015 * S));
        animGroup.add(frhStrip);
        frhStripGeo.dispose();
    }

    // 8. Optional Top-Left Reinforced Grommet + Tactical Carabiner Clip + Lot Tag
    if (L.hasCarabinerClip) {
        const gX = L.pouchW * 0.34;
        const gY = L.bodyH + L.flapH * 0.44;
        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGrommet * 0.56, -0.010 * S], [L.rGrommet, -0.010 * S],
            [L.rGrommet, 0.010 * S], [L.rGrommet * 0.56, 0.010 * S]
        ], 14));
        const grommet = markNamedPart(makeMesh('mre_grommet_ring', grommetGeo, matMetal));
        grommet.rotation.x = Math.PI * 0.5;
        grommet.position.set(gX, gY, 0);
        animGroup.add(grommet);
        grommetGeo.dispose();

        const clipPts = [
            [gX, gY + 0.002 * S, 0],
            [gX + 0.016 * S, gY + 0.024 * S, 0.004 * S],
            [gX + 0.042 * S, gY + 0.028 * S, 0.004 * S],
            [gX + 0.054 * S, gY + 0.004 * S, 0.002 * S],
            [gX + 0.044 * S, gY - 0.024 * S, 0],
            [gX + 0.016 * S, gY - 0.020 * S, -0.002 * S]
        ];
        const clipGeo = makeTaperedTube(clipPts, L.rCarabiner, 14, 8, { profile: 'round' });
        const clipMesh = markNamedPart(makeMesh('mre_carabiner_body', clipGeo, matMetal));
        animGroup.add(clipMesh);
        clipGeo.dispose();

        const gateGeo = makeTaperedTube([
            [gX + 0.014 * S, gY - 0.018 * S, -0.002 * S],
            [gX + 0.002 * S, gY + 0.002 * S, 0]
        ], L.rCarabiner * 0.86, 6, 8, { profile: 'round' });
        const gateMesh = makeMesh('mre_carabiner_gate', gateGeo, matClipGate);
        animGroup.add(gateMesh);
        gateGeo.dispose();

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.006 * S, 0.0025 * S, 1, 2.3));
        const tagMesh = markNamedPart(makeMesh('mre_lot_id_tag', tagGeo, matClipGate));
        tagMesh.position.set(gX + 0.046 * S, gY - 0.042 * S, 0.002 * S);
        tagMesh.rotation.set(0.06, -0.18, 0.14);
        animGroup.add(tagMesh);
        tagGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mre_pouch_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
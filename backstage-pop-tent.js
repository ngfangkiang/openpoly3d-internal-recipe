// Asset: backstage_pop_tent | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Backstage Pop-Up Canopy Tent with Scissor Truss, Valance Banners, Modular Sidewalls & Crew Prep Station

export const meta = {
    id: 'backstage_pop_tent',
    name: 'Backstage Pop Tent',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shelter_canopy', 'workstation_desk', 'surface_placement', 'night_lighting'],
    sceneTags: ['backstage', 'tent', 'canopy', 'concert', 'festival', 'music_stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crew_black', options: ['crew_black', 'festival_cobalt', 'vip_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.6, step: 0.3 },
        sidewallMode: { type: 'select', group: 'structure', default: 'half_back', options: ['open', 'half_back', 'enclosed_3side'] },
        hasBackstageGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crew Black Backstage', values: { colorway: 'crew_black', accentColor: '', widthSpan: 3.0, sidewallMode: 'half_back', hasBackstageGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Canopy', values: { colorway: 'festival_cobalt', accentColor: '', widthSpan: 2.4, sidewallMode: 'open', hasBackstageGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand VIP Enclosed', values: { colorway: 'vip_crimson', accentColor: '', widthSpan: 3.6, sidewallMode: 'enclosed_3side', hasBackstageGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Set Worklights', values: { colorway: 'crew_black', accentColor: '#FF9E2C', widthSpan: 3.3, sidewallMode: 'enclosed_3side', hasBackstageGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Festival Booth', values: { colorway: 'festival_cobalt', accentColor: '#00E5FF', widthSpan: 3.0, sidewallMode: 'open', hasBackstageGear: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stage_truss_arch', 'touring_flight_case', 'dj_mixing_booth', 'backstage_barrier_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeSubdividedSheet, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crew_black', 'festival_cobalt', 'vip_crimson'], 'crew_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.4, 3.6, 3.0);
    const sidewallMode = pick(options.sidewallMode, ['open', 'half_back', 'enclosed_3side'], 'half_back');
    const hasBackstageGear = options.hasBackstageGear !== undefined ? Boolean(options.hasBackstageGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, sidewallMode, hasBackstageGear, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crew_black: { canopy: '#2E343F', trim: '#D4A24C', sidewall: '#39404D', metal: '#B8C4D0', caseBody: '#242933', accent: '#FF9E2C' },
        festival_cobalt: { canopy: '#285CB8', trim: '#F4F7FA', sidewall: '#1F4994', metal: '#C2CDD8', caseBody: '#2C3340', accent: '#00E5FF' },
        vip_crimson: { canopy: '#9C2D3C', trim: '#E6B84C', sidewall: '#7A2230', metal: '#B8C4D0', caseBody: '#2B2429', accent: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crew_black;
    const glowHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        tentW: widthSpan * S,
        tentD: Math.max(2.4, widthSpan * 0.92) * S,
        eaveY: 2.18 * S,
        roofH: 0.88 * S,
        peakY: 3.06 * S,
        valanceH: 0.30 * S,
        footH: 0.045 * S,
        lockY: 1.08 * S,
        legLowerW: 0.056 * S,
        legUpperW: 0.072 * S,
        trussDrop: 0.24 * S,
        tableW: Math.min(1.52, widthSpan * 0.50) * S,
        tableH: 0.75 * S,
        tableD: 0.66 * S,
        tableZ: -Math.max(2.4, widthSpan * 0.92) * 0.24 * S,
        stoolH: 0.46 * S,
        rPin: 0.014 * S,
        rCable: 0.018 * S
    });

    const halfW = L.tentW * 0.5;
    const halfD = L.tentD * 0.5;

    const matCanopy = makeMat('mat_tent_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matSidewall = makeMat('mat_tent_sidewall', 'cloth_accent', {
        color: pal.sidewall, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.14
    });
    const matMetal = makeMat('mat_tent_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkSteel = makeMat('mat_tent_dark_steel', 'metal_hardware', {
        color: '#343A44', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_tent_rubber', 'stone_mineral', {
        color: '#2A2E35', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTableTop = makeMat('mat_tent_tabletop', 'primary_surface', {
        color: '#E6E9EE', roughness: 0.48, metalness: 0.04
    });
    const matCase = makeMat('mat_tent_case', 'primary_surface', {
        color: pal.caseBody, roughness: 0.58, metalness: 0.08, microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', {
        color: '#8C6239', roughness: 0.74, metalness: 0.02
    });
    const matWindow = makeMat('mat_tent_window', 'glass_clear', {
        color: '#A7D8F0', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crew_black;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_tent_canopy) matByName.mat_tent_canopy.color.set(p.canopy);
        if (matByName.mat_tent_sidewall) matByName.mat_tent_sidewall.color.set(p.sidewall);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_case) matByName.mat_tent_case.color.set(p.caseBody);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.24);
            setNightEmissive(matByName.mat_tent_glow, g, 1.55);
        }
    });

    // 1. Four Corner Telescoping Legs, Footplates & Weighted Sandbags
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.footH, 0.20 * S, 0.014 * S, 2, 2.4));
    const lowerLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legLowerW, L.lockY - L.footH + 0.04 * S, L.legLowerW, 0.010 * S, 2, 2.5));
    const upperLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legUpperW, L.eaveY - L.lockY + 0.05 * S, L.legUpperW, 0.012 * S, 2, 2.5));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legUpperW + 0.026 * S, 0.085 * S, L.legUpperW + 0.026 * S, 0.012 * S, 2, 2.4));
    const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legUpperW + 0.032 * S, 0.11 * S, L.legUpperW + 0.032 * S, 0.014 * S, 2, 2.4));
    const sandbagGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.95 });

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * halfW;
            const lz = sz * halfD;

            const foot = makeMesh(`tent_foot_${tag}`, footGeo, matRubber);
            foot.position.set(lx, L.footH * 0.5, lz);

            const legLow = makeMesh(`tent_leg_low_${tag}`, lowerLegGeo, matMetal);
            legLow.position.set(lx, L.footH + (L.lockY - L.footH) * 0.5, lz);

            const collar = makeMesh(`tent_lock_collar_${tag}`, collarGeo, matTrim);
            collar.position.set(lx, L.lockY, lz);

            const legUp = markNamedPart(makeMesh(`tent_leg_up_${tag}`, upperLegGeo, matDarkSteel));
            legUp.position.set(lx, L.lockY + (L.eaveY - L.lockY) * 0.5 + 0.01 * S, lz);

            const slider = makeMesh(`tent_eave_slider_${tag}`, sliderGeo, matTrim);
            slider.position.set(lx, L.eaveY - L.trussDrop, lz);

            const bag = makeMesh(`tent_sandbag_${tag}`, sandbagGeo, matRubber);
            bag.position.set(lx - sx * 0.09 * S, L.footH + 0.08 * S, lz - sz * 0.09 * S);
            bag.rotation.set(0, Math.atan2(-sx, -sz) + (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.04);

            animGroup.add(foot, legLow, collar, legUp, slider, bag);

            addCollider({
                name: `col_tent_leg_${tag}`, type: 'box', parentNode: animGroup,
                center: [lx, L.eaveY * 0.5, lz],
                halfExtents: [0.11 * S, L.eaveY * 0.5, 0.11 * S],
                layer: 'architecture'
            });
        }
    }
    footGeo.dispose(); lowerLegGeo.dispose(); upperLegGeo.dispose(); collarGeo.dispose(); sliderGeo.dispose(); sandbagGeo.dispose();

    // 2. Perimeter Scissor-Truss Frame & Internal Roof Rafters
    const yTrussTop = L.eaveY - 0.03 * S;
    const yTrussBot = L.eaveY - L.trussDrop;
    const trussPinGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5);

    const buildScissorSide = (prefix, pStart, pEnd, normalVec) => {
        const dx = (pEnd[0] - pStart[0]) * 0.5;
        const dz = (pEnd[2] - pStart[2]) * 0.5;
        const off = 0.012 * S;
        for (let bay = 0; bay < 2; bay++) {
            const x0 = pStart[0] + dx * bay;
            const z0 = pStart[2] + dz * bay;
            const x1 = x0 + dx;
            const z1 = z0 + dz;
            makeStrutBetween(`${prefix}_x1_${bay}`, [x0 + normalVec[0] * off, yTrussBot, z0 + normalVec[2] * off], [x1 + normalVec[0] * off, yTrussTop, z1 + normalVec[2] * off], 0.015 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`${prefix}_x2_${bay}`, [x0 - normalVec[0] * off, yTrussTop, z0 - normalVec[2] * off], [x1 - normalVec[0] * off, yTrussBot, z1 - normalVec[2] * off], 0.015 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
        }
        const midPin = makeMesh(`${prefix}_mid_joint`, trussPinGeo, matDarkSteel);
        midPin.position.set(pStart[0] + dx, (yTrussTop + yTrussBot) * 0.5, pStart[2] + dz);
        animGroup.add(midPin);
    };

    buildScissorSide('truss_front', [-halfW, 0, halfD], [halfW, 0, halfD], [0, 0, 1]);
    buildScissorSide('truss_back', [-halfW, 0, -halfD], [halfW, 0, -halfD], [0, 0, -1]);
    buildScissorSide('truss_left', [halfW, 0, -halfD], [halfW, 0, halfD], [1, 0, 0]);
    buildScissorSide('truss_right', [-halfW, 0, -halfD], [-halfW, 0, halfD], [-1, 0, 0]);
    trussPinGeo.dispose();

    const peakHubY = L.peakY - 0.14 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(`roof_rafter_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * halfW, yTrussTop, sz * halfD], [0, peakHubY, 0], 0.018 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
        }
    }
    const peakPostGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.42 * S], [0.044 * S, 0.46 * S], [0.022 * S, 0.54 * S], [0, 0.54 * S]], 10);
    const peakPost = makeMesh('tent_peak_pole', peakPostGeo, matMetal);
    peakPost.position.set(0, L.eaveY + 0.24 * S, 0);
    animGroup.add(peakPost);
    peakPostGeo.dispose();

    // 3. Sculpted 4-Sided Peaked Vinyl Canopy Roof, Hip Piping & Valance Skirt
    const makeRoundedRectPts = (hx, hz, rad) => {
        const pts = [];
        const c = [[hx - rad, hz - rad, 0], [-hx + rad, hz - rad, Math.PI * 0.5], [-hx + rad, -hz + rad, Math.PI], [hx - rad, -hz + rad, Math.PI * 1.5]];
        for (const [cx, cz, a0] of c) {
            for (let k = 0; k <= 3; k++) {
                const a = a0 + (k / 3) * (Math.PI * 0.5);
                pts.push([cx + Math.cos(a) * rad, cz + Math.sin(a) * rad]);
            }
        }
        return pts;
    };
    const roofBasePts = makeRoundedRectPts(halfW + 0.055 * S, halfD + 0.055 * S, 0.07 * S);
    const canopyGeo = makeLoftSurface(
        [[0, L.eaveY, 0], [0, L.eaveY + L.roofH * 0.35, 0], [0, L.eaveY + L.roofH * 0.72, 0], [0, L.peakY, 0]],
        [
            { t: 0.0, profile: roofBasePts, scale: 1.0 },
            { t: 0.35, profile: roofBasePts, scale: 0.60 },
            { t: 0.72, profile: roofBasePts, scale: 0.25 },
            { t: 1.0, profile: roofBasePts, scale: 0.04 }
        ],
        { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    const canopyMesh = markNamedPart(makeMesh('tent_canopy_roof', canopyGeo, matCanopy));
    animGroup.add(canopyMesh);

    const finialGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.095 * S, 0.032 * S], [0.042 * S, 0.085 * S], [0.024 * S, 0.13 * S], [0, 0.145 * S]], 12);
    const finialMesh = markNamedPart(makeMesh('tent_peak_finial', finialGeo, matTrim));
    finialMesh.position.set(0, L.peakY - 0.025 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const hipPts = [
                [sx * (halfW + 0.052 * S), L.eaveY + 0.01 * S, sz * (halfD + 0.052 * S)],
                [sx * (halfW + 0.052 * S) * 0.60, L.eaveY + L.roofH * 0.35 + 0.014 * S, sz * (halfD + 0.052 * S) * 0.60],
                [sx * (halfW + 0.052 * S) * 0.25, L.eaveY + L.roofH * 0.72 + 0.014 * S, sz * (halfD + 0.052 * S) * 0.25],
                [0, L.peakY + 0.008 * S, 0]
            ];
            const seamGeo = makeTaperedTube(hipPts, 0.016 * S, 10, 6);
            animGroup.add(makeMesh(`tent_hip_seam_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, seamGeo, matTrim));
        }
    }

    const valY = L.eaveY - L.valanceH * 0.5 + 0.02 * S;
    const valThick = 0.036 * S;
    const valFront = markNamedPart(makeMesh('tent_valance_front', makeRoundedBox(L.tentW + 0.09 * S, L.valanceH, valThick, 0.010 * S, 2, 2.4), matCanopy));
    valFront.position.set(0, valY, halfD + 0.048 * S);
    const valBack = markNamedPart(makeMesh('tent_valance_back', makeRoundedBox(L.tentW + 0.09 * S, L.valanceH, valThick, 0.010 * S, 2, 2.4), matCanopy));
    valBack.position.set(0, valY, -(halfD + 0.048 * S));
    const valLeft = makeMesh('tent_valance_left', makeRoundedBox(valThick, L.valanceH - 0.008 * S, L.tentD + 0.06 * S, 0.010 * S, 2, 2.4), matCanopy);
    valLeft.position.set(halfW + 0.048 * S, valY, 0);
    const valRight = makeMesh('tent_valance_right', makeRoundedBox(valThick, L.valanceH - 0.008 * S, L.tentD + 0.06 * S, 0.010 * S, 2, 2.4), matCanopy);
    valRight.position.set(-(halfW + 0.048 * S), valY, 0);
    animGroup.add(valFront, valBack, valLeft, valRight);

    const trimStripFBGeo = makeRoundedBox(L.tentW + 0.11 * S, 0.042 * S, valThick + 0.012 * S, 0.008 * S, 1, 2.5);
    const trimStripLRGeo = makeRoundedBox(valThick + 0.012 * S, 0.042 * S, L.tentD + 0.07 * S, 0.008 * S, 1, 2.5);
    const trimY = valY - L.valanceH * 0.5 + 0.022 * S;
    for (const sz of [-1, 1]) {
        const ts = makeMesh(`tent_valance_trim_${sz > 0 ? 'f' : 'b'}`, trimStripFBGeo, matTrim);
        ts.position.set(0, trimY, sz * (halfD + 0.048 * S));
        animGroup.add(ts);
    }
    for (const sx of [-1, 1]) {
        const ts = makeMesh(`tent_valance_trim_${sx > 0 ? 'l' : 'r'}`, trimStripLRGeo, matTrim);
        ts.position.set(sx * (halfW + 0.048 * S), trimY, 0);
        animGroup.add(ts);
    }
    trimStripFBGeo.dispose(); trimStripLRGeo.dispose();

    const cornerSleeveGeo = makeRoundedBox(0.11 * S, L.valanceH + 0.02 * S, 0.11 * S, 0.018 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cs = makeMesh(`tent_corner_sleeve_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerSleeveGeo, matTrim);
            cs.position.set(sx * (halfW + 0.032 * S), valY, sz * (halfD + 0.032 * S));
            animGroup.add(cs);
        }
    }
    cornerSleeveGeo.dispose();

    // 512px Valance Header Banner Decals (Front +Z and Back -Z)
    const bannerMat = makeCanvasDecal('mat_tent_banner_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(10, 14, w - 20, h - 28);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 18, w - 28, h - 36);
        ctx2d.fillStyle = pal.trim;
        for (let k = 0; k < 4; k++) {
            ctx2d.fillRect(28 + k * 16, 30, 8, h - 60);
            ctx2d.fillRect(w - 36 - k * 16, 30, 8, h - 60);
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BACKSTAGE', w * 0.5, h * 0.44, w - 210);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('ALL ACCESS  •  STAGE CREW', w * 0.5, h * 0.74, w - 210);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.08, dayEmissive: glowHex, dayEmissiveIntensity: 0.05, nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true });

    mountSurfaceDecal('tent_banner_front', valFront, bannerMat, [Math.min(L.tentW * 0.68, 2.0 * S), L.valanceH * 0.74], { face: '+z', offsetUV: [0, 0.015 * S], surfaceOffset: 0.005 * S, parent: animGroup });
    mountSurfaceDecal('tent_banner_back', valBack, bannerMat, [Math.min(L.tentW * 0.68, 2.0 * S), L.valanceH * 0.74], { face: '-z', offsetUV: [0, 0.015 * S], surfaceOffset: 0.005 * S, parent: animGroup });

    // 4. Modular Sidewall Curtains (Structure Knob: open | half_back | enclosed_3side)
    if (sidewallMode !== 'open') {
        const wallH = L.eaveY - L.valanceH * 0.65 - 0.04 * S;
        const wallCenterY = 0.04 * S + wallH * 0.5;
        const backWall = markNamedPart(makeMesh('tent_sidewall_back', makeSubdividedSheet(L.tentW - 0.04 * S, wallH, 0.020 * S, { segX: 12, segY: 6, pleatAmp: 0.018 * S, pleatCount: 6, centered: true }), matSidewall));
        backWall.position.set(0, wallCenterY, -(halfD - 0.015 * S));
        animGroup.add(backWall);

        const strapGeo = makeRoundedBox(0.095 * S, 0.045 * S, 0.095 * S, 0.010 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sy of [0.45 * S, 1.32 * S]) {
                const st = makeMesh(`tent_velcro_back_${sx > 0 ? 'l' : 'r'}_${sy > S ? 'hi' : 'lo'}`, strapGeo, matTrim);
                st.position.set(sx * halfW, sy, -halfD);
                animGroup.add(st);
            }
        }

        if (sidewallMode === 'half_back') {
            const rollGeo = makeLatheProfile([[0, -halfD + 0.08 * S], [0.068 * S, -halfD + 0.08 * S], [0.072 * S, 0], [0.068 * S, halfD - 0.08 * S], [0, halfD - 0.08 * S]], 10);
            for (const sx of [-1, 1]) {
                const roll = markNamedPart(makeMesh(`tent_rolled_curtain_${sx > 0 ? 'l' : 'r'}`, rollGeo, matSidewall));
                roll.rotation.x = Math.PI * 0.5;
                roll.position.set(sx * (halfW - 0.04 * S), L.eaveY - L.valanceH - 0.02 * S, 0);
                animGroup.add(roll);
                for (const tz of [-halfD * 0.55, 0, halfD * 0.55]) {
                    const tie = makeMesh(`tent_roll_tie_${sx > 0 ? 'l' : 'r'}_${tz > 0 ? 'f' : tz < 0 ? 'b' : 'm'}`, makeRoundedBox(0.16 * S, 0.16 * S, 0.036 * S, 0.008 * S, 1, 2.5), matTrim);
                    tie.position.set(sx * (halfW - 0.04 * S), L.eaveY - L.valanceH - 0.02 * S, tz);
                    animGroup.add(tie);
                }
            }
            rollGeo.dispose();
        } else if (sidewallMode === 'enclosed_3side') {
            const sideGeo = makeSubdividedSheet(L.tentD - 0.04 * S, wallH, 0.020 * S, { segX: 10, segY: 6, pleatAmp: 0.016 * S, pleatCount: 5, centered: true });
            const wallL = markNamedPart(makeMesh('tent_sidewall_left', sideGeo, matSidewall));
            wallL.rotation.y = Math.PI * 0.5;
            wallL.position.set(halfW - 0.015 * S, wallCenterY, 0);
            const wallR = markNamedPart(makeMesh('tent_sidewall_right', sideGeo, matSidewall));
            wallR.rotation.y = -Math.PI * 0.5;
            wallR.position.set(-(halfW - 0.015 * S), wallCenterY, 0);
            animGroup.add(wallL, wallR);
            sideGeo.dispose();

            const winFrame = makeMesh('tent_side_window_frame', makeRecessedPanel(0.055 * S, 0.72 * S, 0.96 * S, 0.06 * S, 0.032 * S, 0.010 * S, { upAxis: '+x' }), matTrim);
            winFrame.position.set(halfW - 0.004 * S, 1.34 * S, 0.05 * S);
            const winPane = makeMesh('tent_side_window_pane', makeRoundedBox(0.014 * S, 0.60 * S, 0.84 * S, 0.004 * S, 1, 2.6), matWindow, false);
            winPane.position.set(halfW + 0.006 * S, 1.34 * S, 0.05 * S);
            animGroup.add(winFrame, winPane);
        }
        strapGeo.dispose();
    }

    // 5. Overhead Center Work Lantern (Always Present for Night Mode)
    makeStrutBetween('tent_lantern_stem', [0, peakHubY, 0], [0, L.eaveY + 0.14 * S, 0], 0.012 * S, matDarkSteel, { parent: animGroup, embed: 0.015 * S });
    const shadeGeo = makeLatheProfile([[0, 0.095 * S], [0.055 * S, 0.095 * S], [0.16 * S, 0.02 * S], [0.15 * S, 0], [0, 0]], 12);
    const lanternShade = markNamedPart(makeMesh('tent_overhead_lantern', shadeGeo, matDarkSteel));
    lanternShade.position.set(0, L.eaveY + 0.07 * S, 0);
    const lanternBulb = makeMesh('tent_overhead_bulb', makeSmoothBlob(0.072 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 1.0, scaleY: 0.75, scaleZ: 1.0 }), matGlow, false);
    lanternBulb.position.set(0, L.eaveY + 0.055 * S, 0);
    animGroup.add(lanternShade, lanternBulb);
    shadeGeo.dispose();

    // 6. Backstage Folding Crew Table (Always Present -> Ergonomic 0.75m tabletop_center)
    const tableGroup = makeGroup('backstage_prep_table');
    tableGroup.position.set(0, 0, L.tableZ);
    const topThick = 0.048 * S;
    const tableTop = markNamedPart(makeMesh('tent_table_top', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, topThick, L.tableD, 0.016 * S, 2, 2.5)), matTableTop));
    tableTop.position.set(0, L.tableH - topThick * 0.5, 0);
    const tableApron = makeMesh('tent_table_apron', makeRoundedBox(L.tableW - 0.12 * S, 0.045 * S, L.tableD - 0.12 * S, 0.008 * S, 1, 2.5), matDarkSteel);
    tableApron.position.set(0, L.tableH - topThick - 0.020 * S, 0);
    tableGroup.add(tableTop, tableApron);

    for (const sx of [-1, 1]) {
        const lx = sx * (L.tableW * 0.42);
        for (const sz of [-1, 1]) {
            const lzTop = sz * (L.tableD * 0.36);
            const lzBot = sz * (L.tableD * 0.42);
            makeStrutBetween(`table_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [lx, L.tableH - topThick - 0.015 * S, lzTop], [lx, 0.015 * S, lzBot], 0.016 * S, matDarkSteel, { parent: tableGroup, embed: 0.012 * S });
        }
        makeStrutBetween(`table_brace_${sx > 0 ? 'l' : 'r'}`, [lx, 0.22 * S, -L.tableD * 0.40], [lx, 0.22 * S, L.tableD * 0.40], 0.013 * S, matMetal, { parent: tableGroup, embed: 0.012 * S });
    }
    makeStrutBetween('table_cross_stretcher', [-L.tableW * 0.42, 0.22 * S, 0], [L.tableW * 0.42, 0.22 * S, 0], 0.013 * S, matMetal, { parent: tableGroup, embed: 0.012 * S });

    // Setlist Clipboard & Crew Radio on Table
    const clipboard = makeMesh('tent_setlist_clipboard', makeRoundedBox(0.24 * S, 0.016 * S, 0.32 * S, 0.005 * S, 1, 2.5), matWood);
    clipboard.position.set(-L.tableW * 0.26, L.tableH + 0.008 * S, 0.04 * S);
    clipboard.rotation.y = 0.22;
    const radioBody = makeMesh('tent_crew_radio', makeRoundedBox(0.065 * S, 0.14 * S, 0.044 * S, 0.010 * S, 2, 2.4), matDarkSteel);
    radioBody.position.set(L.tableW * 0.30, L.tableH + 0.070 * S, -0.08 * S);
    radioBody.rotation.y = -0.35;
    const radioAnt = makeMesh('tent_crew_radio_ant', makeRoundedBox(0.012 * S, 0.12 * S, 0.012 * S, 0.004 * S, 1, 2.5), matRubber);
    radioAnt.position.set(L.tableW * 0.30 + 0.018 * S, L.tableH + 0.18 * S, -0.08 * S);
    tableGroup.add(clipboard, radioBody, radioAnt);
    animGroup.add(tableGroup);

    // 7. Hero Asymmetric Backstage Gear (Flight Case, Crew Stool, Coiled XLR Cable & Front LED Bar)
    if (hasBackstageGear) {
        const caseGroup = makeGroup('backstage_flight_case');
        const caseW = 0.64 * S, caseH = 0.48 * S, caseD = 0.46 * S, wheelH = 0.075 * S;
        caseGroup.position.set(-halfW * 0.56, 0, halfD * 0.32);
        caseGroup.rotation.y = 0.24;

        const caseBody = markNamedPart(makeMesh('tent_flight_case_body', makeRecessedPanel(caseW, caseH, caseD, 0.045 * S, 0.025 * S, 0.012 * S), matCase));
        caseBody.position.set(0, wheelH + caseH * 0.5, 0);
        const caseRim = makeMesh('tent_flight_case_rim', bakeConvexEdgeHighlight(makeRoundedBox(caseW + 0.022 * S, 0.045 * S, caseD + 0.022 * S, 0.010 * S, 2, 2.5)), matMetal);
        caseRim.position.set(0, wheelH + caseH * 0.72, 0);
        const caseLatch = makeMesh('tent_flight_case_latch', makeRoundedBox(0.10 * S, 0.085 * S, 0.028 * S, 0.006 * S, 1, 2.5), matTrim);
        caseLatch.position.set(0, wheelH + caseH * 0.72, caseD * 0.5 + 0.012 * S);
        caseGroup.add(caseBody, caseRim, caseLatch);

        const casterGeo = makeLatheProfile([[0, -0.022 * S], [0.036 * S, -0.022 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]], 8);
        for (const cx of [-1, 1]) {
            for (const cz of [-1, 1]) {
                const caster = makeMesh(`case_wheel_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`, casterGeo, matRubber);
                caster.rotation.z = Math.PI * 0.5;
                caster.position.set(cx * (caseW * 0.36), 0.036 * S, cz * (caseD * 0.34));
                caseGroup.add(caster);
            }
        }
        casterGeo.dispose();

        const caseStencilMat = makeCanvasDecal('mat_case_stencil', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = '#F2C94C';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2C94C';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('AUDIO • PRO', w * 0.5, h * 0.5, w - 36);
        }, { width: 256, height: 128, roughness: 0.44, metalness: 0.05 });
        mountSurfaceDecal('tent_case_stencil_decal', caseBody, caseStencilMat, [caseW * 0.62, caseH * 0.36], { face: '+z', offsetUV: [0, -0.06 * S], surfaceOffset: 0.005 * S, parent: caseGroup });
        animGroup.add(caseGroup);

        // Folding Backstage Crew Stool (Ergonomic 0.46m seat_point)
        const stoolX = halfW * 0.54;
        const stoolZ = halfD * 0.24;
        const stoolGroup = makeGroup('backstage_crew_stool');
        stoolGroup.position.set(stoolX, 0, stoolZ);
        stoolGroup.rotation.y = -0.32;
        const stoolSeat = markNamedPart(makeMesh('tent_crew_stool_seat', makeRoundedBox(0.38 * S, 0.055 * S, 0.34 * S, 0.018 * S, 2, 2.3), matCanopy));
        stoolSeat.position.set(0, L.stoolH - 0.027 * S, 0);
        stoolGroup.add(stoolSeat);
        for (const sz of [-1, 1]) {
            const zOff = sz * 0.13 * S;
            makeStrutBetween(`stool_x1_${sz > 0 ? 'f' : 'b'}`, [-0.15 * S, 0.012 * S, zOff], [0.15 * S, L.stoolH - 0.04 * S, zOff], 0.014 * S, matDarkSteel, { parent: stoolGroup, embed: 0.012 * S });
            makeStrutBetween(`stool_x2_${sz > 0 ? 'f' : 'b'}`, [0.15 * S, 0.012 * S, zOff + sz * 0.014 * S], [-0.15 * S, L.stoolH - 0.04 * S, zOff + sz * 0.014 * S], 0.014 * S, matDarkSteel, { parent: stoolGroup, embed: 0.012 * S });
        }
        animGroup.add(stoolGroup);

        // Coiled Stage XLR Cable Bundle on Floor
        const coilPts = [];
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            coilPts.push([halfW * 0.62 + Math.cos(ang) * 0.18 * S, 0.022 * S, -halfD * 0.54 + Math.sin(ang) * 0.16 * S]);
        }
        const coilGeo = makeTaperedTube(coilPts, L.rCable, 18, 6, { closed: true });
        animGroup.add(makeMesh('tent_xlr_cable_coil', coilGeo, matRubber));

        // Front Inner Eave LED Work Light Bar
        const ledBar = markNamedPart(makeMesh('tent_led_workbar', makeRoundedBox(0.68 * S, 0.065 * S, 0.075 * S, 0.014 * S, 2, 2.4), matDarkSteel));
        ledBar.position.set(0, yTrussBot - 0.02 * S, halfD - 0.08 * S);
        ledBar.rotation.x = 0.42;
        const ledLens = makeMesh('tent_led_workbar_lens', makeRoundedBox(0.58 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.6), matGlow, false);
        ledLens.position.set(0, yTrussBot - 0.036 * S, halfD - 0.112 * S);
        ledLens.rotation.x = 0.42;
        animGroup.add(ledBar, ledLens);

        addSocket('seat_point', animGroup, [stoolX, L.stoolH, stoolZ], [0, -0.32, 0], { accepts: ['character_rider', 'prop_small'] });
    }

    // Standard Sockets & Analytical Physics Colliders (Total 6 Colliders: 4 Legs + Canopy + Table)
    addSocket('tabletop_center', animGroup, [0, L.tableH, L.tableZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0, valY, halfD + 0.075 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_tent_canopy', type: 'box', parentNode: animGroup,
        center: [0, L.eaveY + L.roofH * 0.38, 0],
        halfExtents: [halfW + 0.06 * S, L.roofH * 0.56, halfD + 0.06 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tent_table', type: 'box', parentNode: animGroup,
        center: [0, L.tableH * 0.5, L.tableZ],
        halfExtents: [L.tableW * 0.5, L.tableH * 0.5, L.tableD * 0.5],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
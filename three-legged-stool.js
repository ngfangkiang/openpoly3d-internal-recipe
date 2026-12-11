// Asset: three_legged_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'three_legged_stool',
    name: 'Three-Legged Artisan Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'surface_placement', 'footrest_support'],
    sceneTags: ['stool', 'three_legged', 'seating', 'furniture', 'interior', 'wood', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_birch', 'espresso_copper', 'sage_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.52, step: 0.02 },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        hasFootrestRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Stool', values: { colorway: 'walnut_brass', accentColor: '', seatHeight: 0.46, hasCushion: true, hasFootrestRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Birch Workshop', values: { colorway: 'nordic_birch', accentColor: '', seatHeight: 0.42, hasCushion: false, hasFootrestRing: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Tall Espresso Counter', values: { colorway: 'espresso_copper', accentColor: '', seatHeight: 0.50, hasCushion: true, hasFootrestRing: true, nightMode: false, scale: 1.06 } },
        night_or_state: { label: 'Warm Lounge Night', values: { colorway: 'espresso_copper', accentColor: '#FF9E2C', seatHeight: 0.48, hasCushion: true, hasFootrestRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Sage Studio', values: { colorway: 'sage_studio', accentColor: '#00E5FF', seatHeight: 0.44, hasCushion: false, hasFootrestRing: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['round_cafe_table', 'artisan_workbench', 'turned_wood_chair', 'leather_pouf_ottoman'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_birch', 'espresso_copper', 'sage_studio'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.40, 0.52, 0.46);
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const hasFootrestRing = options.hasFootrestRing !== undefined ? Boolean(options.hasFootrestRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasCushion, hasFootrestRing, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#8B5A32', woodDark: '#5D391D', cushion: '#3D5A4C', strap: '#5A3A22', brass: '#D4A24C', steel: '#3A414A', glow: '#FF9E2C' },
        nordic_birch: { wood: '#D8B98E', woodDark: '#AD885C', cushion: '#2F6FD6', strap: '#7A5434', brass: '#C2CDD8', steel: '#4A5260', glow: '#FFF2A6' },
        espresso_copper: { wood: '#4E3426', woodDark: '#332016', cushion: '#8C3B32', strap: '#3E2519', brass: '#D48A5A', steel: '#2C3138', glow: '#FF9E2C' },
        sage_studio: { wood: '#9C734B', woodDark: '#6B4C30', cushion: '#5A7D68', strap: '#4F3524', brass: '#D6B162', steel: '#36404A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cushionH = hasCushion ? 0.046 * S : 0;
    const seatTopY = seatHeight * S;
    const woodTopY = seatTopY - cushionH;
    const seatThick = 0.044 * S;
    const seatBotY = woodTopY - seatThick;

    const L = strictLayout({
        S,
        seatTopY,
        woodTopY,
        seatThick,
        seatBotY,
        cushionH,
        rSeat: 0.185 * S,
        rPlinth: 0.128 * S,
        plinthH: 0.028 * S,
        rTopAnchor: 0.106 * S,
        rFoot: 0.205 * S,
        rLegBot: 0.017 * S,
        rLegMid: 0.023 * S,
        rLegTop: 0.027 * S,
        stretcherFrac: 0.34,
        rRingTube: 0.011 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_stool_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matWoodDark = makeMat('mat_stool_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matCushion = makeMat('mat_stool_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matStrap = makeMat('mat_stool_strap', 'secondary_trim', { color: pal.strap, roughness: 0.78, metalness: 0.03, microKind: 'leather' });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', { color: '#272B31', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matBrass = makeMat('mat_stool_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_stool_steel', 'metal_hardware', { color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalPlaque = makeCanvasDecal('decal_stool_maker', (ctx, w, h) => {
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE74';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.05, h * 0.08, w * 0.90, h * 0.84);
        ctx.fillStyle = '#F5DFB0';
        ctx.font = `700 ${Math.round(h * 0.30)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER NO.3', w * 0.5, h * 0.42, w * 0.80);
        ctx.font = `600 ${Math.round(h * 0.18)}px sans-serif`;
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('HAND-TURNED SOLID', w * 0.5, h * 0.72, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.40 });

    const decalSeatMedallion = makeCanvasDecal('decal_seat_medallion', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.strokeStyle = 'rgba(72, 42, 20, 0.65)';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.70, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i * Math.PI * 2) / 12;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.70, cy + Math.sin(a) * rad * 0.70);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
            ctx.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.68, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
        if (matByName.mat_stool_wood_dark) matByName.mat_stool_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stool_cushion) matByName.mat_stool_cushion.color.set(p.cushion);
        if (matByName.mat_stool_strap) matByName.mat_stool_strap.color.set(p.strap);
        if (matByName.mat_stool_brass) matByName.mat_stool_brass.color.set(p.brass);
        if (matByName.mat_stool_steel) matByName.mat_stool_steel.color.set(p.steel);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.08);
            setNightEmissive(matByName.mat_stool_glow, g, 1.45);
        }
    });

    const seatGeo = makeLatheProfile([
        [0, 0],
        [L.rSeat * 0.78, 0],
        [L.rSeat * 0.92, 0.007 * S],
        [L.rSeat, L.seatThick * 0.34],
        [L.rSeat, L.seatThick * 0.68],
        [L.rSeat * 0.95, L.seatThick * 0.92],
        [L.rSeat * 0.82, L.seatThick],
        [L.rSeat * 0.48, L.seatThick - 0.004 * S],
        [0, L.seatThick - 0.007 * S]
    ], 22);
    const seatMesh = markNamedPart(makeMesh('stool_seat_top', seatGeo, matWood));
    seatMesh.position.set(0, L.seatBotY, 0);
    animGroup.add(seatMesh);
    seatGeo.dispose();

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.86, 0],
        [L.rPlinth, 0.007 * S],
        [L.rPlinth, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.94, L.plinthH],
        [0, L.plinthH]
    ], 18);
    const plinthMesh = markNamedPart(makeMesh('stool_underseat_plinth', plinthGeo, matWoodDark));
    plinthMesh.position.set(0, L.seatBotY - L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const glowRingPts = [];
    const rGlow = L.rPlinth * 0.98;
    const glowY = L.seatBotY - L.plinthH * 0.42;
    for (let i = 0; i < 20; i++) {
        const a = (i * Math.PI * 2) / 20;
        glowRingPts.push([Math.sin(a) * rGlow, glowY, Math.cos(a) * rGlow]);
    }
    const glowRing = markNamedPart(makeMesh('stool_underseat_glow_ring', makeTaperedTube(glowRingPts, 0.0045 * S, 20, 6, { closed: true, normalHint: [0, 1, 0] }), matGlow, false));
    animGroup.add(glowRing);

    const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
    const legTopY = L.seatBotY + 0.014 * S;
    const upVec = new THREE.Vector3(0, 1, 0);
    const legTopPts = [];
    const legStretcherPts = [];
    const legFootPts = [];

    const sampleVec = new THREE.Vector3(
        Math.sin(legAngles[0]) * (L.rTopAnchor - L.rFoot),
        legTopY,
        Math.cos(legAngles[0]) * (L.rTopAnchor - L.rFoot)
    );
    const legLen = sampleVec.length();

    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 0.95, 0],
        [L.rLegBot, 0.015 * S],
        [L.rLegBot * 1.12, legLen * 0.16],
        [L.rLegMid * 1.06, legLen * L.stretcherFrac - 0.016 * S],
        [L.rLegMid * 1.16, legLen * L.stretcherFrac],
        [L.rLegMid * 1.06, legLen * L.stretcherFrac + 0.016 * S],
        [L.rLegTop * 0.96, legLen * 0.78],
        [L.rLegTop * 1.08, legLen * 0.92],
        [L.rLegTop, legLen],
        [0, legLen]
    ], 12);

    const ferruleH = 0.048 * S;
    const ferruleGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rLegBot * 1.08, 0.008 * S],
        [L.rLegBot * 1.16, ferruleH - 0.005 * S],
        [L.rLegBot * 1.10, ferruleH],
        [0, ferruleH]
    ], 12);

    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 0.96, 0],
        [L.rLegBot * 1.06, 0.005 * S],
        [L.rLegBot * 1.02, 0.012 * S],
        [0, 0.012 * S]
    ], 10);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rLegTop * 1.28, 0],
        [L.rLegTop * 1.32, 0.010 * S],
        [L.rLegTop * 1.24, 0.022 * S],
        [0, 0.022 * S]
    ], 12);

    const tenonGeo = makeLatheProfile([
        [0, 0],
        [L.rLegTop * 0.72, 0],
        [L.rLegTop * 0.68, 0.007 * S],
        [0, 0.007 * S]
    ], 10);

    for (let i = 0; i < 3; i++) {
        const ang = legAngles[i];
        const sinA = Math.sin(ang), cosA = Math.cos(ang);
        const footPos = [sinA * L.rFoot, 0, cosA * L.rFoot];
        const topPos = [sinA * L.rTopAnchor, legTopY, cosA * L.rTopAnchor];
        const dir = new THREE.Vector3(topPos[0] - footPos[0], topPos[1] - footPos[1], topPos[2] - footPos[2]).normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(upVec, dir);

        legFootPts.push(footPos);
        legTopPts.push(topPos);

        const sPt = [
            footPos[0] + dir.x * (legLen * L.stretcherFrac),
            footPos[1] + dir.y * (legLen * L.stretcherFrac),
            footPos[2] + dir.z * (legLen * L.stretcherFrac)
        ];
        legStretcherPts.push(sPt);

        const leg = markNamedPart(makeMesh(`stool_leg_${i}`, legGeo, matWood));
        leg.position.set(footPos[0], footPos[1], footPos[2]);
        leg.quaternion.copy(quat);

        const ferrule = markNamedPart(makeMesh(`stool_ferrule_${i}`, ferruleGeo, matBrass));
        ferrule.position.set(footPos[0], footPos[1], footPos[2]);
        ferrule.quaternion.copy(quat);

        const glide = makeMesh(`stool_glide_${i}`, glideGeo, matRubber);
        glide.position.set(footPos[0], footPos[1], footPos[2]);
        glide.quaternion.copy(quat);

        const collarDist = legLen - 0.038 * S;
        const collar = makeMesh(`stool_mortise_collar_${i}`, collarGeo, matBrass);
        collar.position.set(footPos[0] + dir.x * collarDist, footPos[1] + dir.y * collarDist, footPos[2] + dir.z * collarDist);
        collar.quaternion.copy(quat);

        const gusset = makeMesh(`stool_apron_brace_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.030 * S, 0.068 * S, 0.007 * S, 1, 2.5)), matWoodDark);
        gusset.position.set(sinA * (L.rTopAnchor * 0.88), L.seatBotY - 0.012 * S, cosA * (L.rTopAnchor * 0.88));
        gusset.rotation.y = ang;

        animGroup.add(leg, ferrule, glide, collar, gusset);

        if (!hasCushion) {
            const tenon = makeMesh(`stool_tenon_wedge_${i}`, tenonGeo, matWoodDark);
            tenon.position.set(sinA * (L.rTopAnchor * 0.96), L.woodTopY - 0.003 * S, cosA * (L.rTopAnchor * 0.96));
            animGroup.add(tenon);
        }
    }
    legGeo.dispose(); ferruleGeo.dispose(); glideGeo.dispose(); collarGeo.dispose(); tenonGeo.dispose();

    const stretcherY = legStretcherPts[0][1];
    const rStretcher = Math.hypot(legStretcherPts[0][0], legStretcherPts[0][2]);

    if (hasFootrestRing) {
        const ringPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i * Math.PI * 2) / 24;
            ringPts.push([Math.sin(a) * rStretcher, stretcherY, Math.cos(a) * rStretcher]);
        }
        const footRing = markNamedPart(makeMesh('stool_footrest_ring', makeTaperedTube(ringPts, L.rRingTube, 24, 8, { closed: true, normalHint: [0, 1, 0] }), matSteel));
        animGroup.add(footRing);

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.044 * S, 0.007 * S, 1, 2.5));
        const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (let i = 0; i < 3; i++) {
            const ang = legAngles[i];
            const p = legStretcherPts[i];
            const clampMesh = markNamedPart(makeMesh(`stool_footrest_clamp_${i}`, clampGeo, matBrass));
            clampMesh.position.set(p[0], p[1], p[2]);
            clampMesh.rotation.y = ang;
            const rivet = makeMesh(`stool_footrest_rivet_${i}`, rivetGeo, matBrass);
            rivet.position.set(p[0] + Math.sin(ang) * 0.022 * S, p[1], p[2] + Math.cos(ang) * 0.022 * S);
            animGroup.add(clampMesh, rivet);

            const nextP = legStretcherPts[(i + 1) % 3];
            makeStrutBetween(
                `stool_cross_tie_${i}`,
                [p[0] * 0.88, stretcherY - 0.022 * S, p[2] * 0.88],
                [nextP[0] * 0.88, stretcherY - 0.022 * S, nextP[2] * 0.88],
                0.0085 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
            );
        }
        clampGeo.dispose(); rivetGeo.dispose();
    } else {
        const hubGeo = makeLatheProfile([
            [0, 0],
            [0.032 * S, 0],
            [0.038 * S, 0.012 * S],
            [0.038 * S, 0.028 * S],
            [0.030 * S, 0.040 * S],
            [0, 0.040 * S]
        ], 14);
        const hub = markNamedPart(makeMesh('stool_stretcher_hub', hubGeo, matWoodDark));
        hub.position.set(0, stretcherY - 0.020 * S, 0);
        const hubCap = makeMesh('stool_stretcher_hub_cap', new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.008 * S, 10), matBrass);
        hubCap.position.set(0, stretcherY + 0.022 * S, 0);
        animGroup.add(hub, hubCap);
        hubGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const p = legStretcherPts[i];
            makeStrutBetween(
                `stool_stretcher_spoke_${i}`,
                [0, stretcherY, 0],
                [p[0], p[1], p[2]],
                [0.014 * S, 0.012 * S], matWood, { parent: animGroup, embed: 0.016 * S }
            );
        }
    }

    if (hasCushion) {
        const rCush = L.rSeat * 0.96;
        const cH = L.cushionH;
        const cushGeo = makeLatheProfile([
            [0, 0],
            [rCush * 0.92, 0],
            [rCush, cH * 0.25],
            [rCush * 0.99, cH * 0.62],
            [rCush * 0.86, cH * 0.92],
            [rCush * 0.56, cH],
            [rCush * 0.20, cH * 0.92],
            [0, cH * 0.80]
        ], 22);
        const cushMesh = markNamedPart(makeMesh('stool_cushion_body', cushGeo, matCushion));
        cushMesh.position.set(0, L.woodTopY - 0.004 * S, 0);
        animGroup.add(cushMesh);
        cushGeo.dispose();

        const pipePts = [];
        const pipeY = L.woodTopY + cH * 0.14;
        for (let i = 0; i < 24; i++) {
            const a = (i * Math.PI * 2) / 24;
            pipePts.push([Math.sin(a) * (rCush * 0.995), pipeY, Math.cos(a) * (rCush * 0.995)]);
        }
        const piping = makeMesh('stool_cushion_piping', makeTaperedTube(pipePts, 0.0065 * S, 24, 6, { closed: true, normalHint: [0, 1, 0] }), matStrap);
        const tuftBtn = makeMesh('stool_cushion_button', new THREE.SphereGeometry(0.016 * S, 10, 8), matBrass);
        tuftBtn.scale.set(1, 0.48, 1);
        tuftBtn.position.set(0, L.woodTopY + cH * 0.80, 0);
        animGroup.add(piping, tuftBtn);

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.048 * S, 0.009 * S, 0.003 * S, 1, 2.5));
        const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (let i = 0; i < 3; i++) {
            const a = legAngles[i] + Math.PI / 3;
            const sX = Math.sin(a) * (L.rSeat + 0.002 * S);
            const sZ = Math.cos(a) * (L.rSeat + 0.002 * S);
            const tie = makeMesh(`stool_cushion_strap_${i}`, strapGeo, matStrap);
            tie.position.set(sX, L.woodTopY - 0.006 * S, sZ);
            tie.rotation.y = a;
            const stud = makeMesh(`stool_cushion_stud_${i}`, studGeo, matBrass);
            stud.position.set(Math.sin(a) * (L.rSeat + 0.007 * S), L.woodTopY - 0.020 * S, Math.cos(a) * (L.rSeat + 0.007 * S));
            animGroup.add(tie, stud);
        }
        strapGeo.dispose(); studGeo.dispose();
    } else {
        mountSurfaceDecal('stool_seat_medallion_decal', seatMesh, decalSeatMedallion, [L.rSeat * 1.12, L.rSeat * 1.12], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });
    }

    const carryLoopPts = [
        [L.rSeat - 0.004 * S, L.seatBotY + L.seatThick * 0.56, -0.042 * S],
        [L.rSeat + 0.024 * S, L.seatBotY + L.seatThick * 0.50, -0.026 * S],
        [L.rSeat + 0.032 * S, L.seatBotY + L.seatThick * 0.44, 0],
        [L.rSeat + 0.024 * S, L.seatBotY + L.seatThick * 0.50, 0.026 * S],
        [L.rSeat - 0.004 * S, L.seatBotY + L.seatThick * 0.56, 0.042 * S]
    ];
    const carryStrap = markNamedPart(makeMesh('stool_carry_strap', makeTaperedTube(carryLoopPts, 0.007 * S, 12, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }), matStrap));
    const strapRivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const rivetA = makeMesh('stool_strap_rivet_a', strapRivetGeo, matBrass);
    rivetA.position.set(L.rSeat + 0.002 * S, L.seatBotY + L.seatThick * 0.55, -0.038 * S);
    const rivetB = makeMesh('stool_strap_rivet_b', strapRivetGeo, matBrass);
    rivetB.position.set(L.rSeat + 0.002 * S, L.seatBotY + L.seatThick * 0.55, 0.038 * S);
    animGroup.add(carryStrap, rivetA, rivetB);
    strapRivetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.5));
    const plaqueFront = markNamedPart(makeMesh('stool_maker_plaque_front', plaqueGeo, matBrass));
    plaqueFront.position.set(0, L.seatBotY - L.plinthH * 0.46, L.rPlinth + 0.002 * S);
    const plaqueBack = markNamedPart(makeMesh('stool_maker_plaque_back', plaqueGeo, matBrass));
    plaqueBack.position.set(0, L.seatBotY - L.plinthH * 0.46, -(L.rPlinth + 0.002 * S));
    plaqueBack.rotation.y = Math.PI;
    animGroup.add(plaqueFront, plaqueBack);
    plaqueGeo.dispose();

    mountSurfaceDecal('stool_plaque_front_decal', plaqueFront, decalPlaque, [0.062 * S, 0.024 * S], { face: '+z', surfaceOffset: 0.004 * S });
    mountSurfaceDecal('stool_plaque_back_decal', plaqueBack, decalPlaque, [0.062 * S, 0.024 * S], { face: '+z', surfaceOffset: 0.004 * S });

    addSocket('seat_point', animGroup, [0, L.seatTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_stool_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
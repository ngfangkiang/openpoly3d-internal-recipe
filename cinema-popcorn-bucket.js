// Asset: cinema_popcorn_bucket | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'cinema_popcorn_bucket',
    name: 'Cinema Popcorn Bucket',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['popcorn', 'bucket', 'cinema', 'snack', 'food', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'royal_blue', 'caramel_gold'] },
        bucketHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.02 },
        fillRatio: { type: 'number', group: 'proportion', default: 0.85, min: 0.45, max: 1.0, step: 0.05 },
        hasCinemaExtras: { type: 'boolean', group: 'structure', default: true },
        hasCarryHandle: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Cinema Bucket',
            values: { colorway: 'classic_red', bucketHeight: 0.34, fillRatio: 0.85, hasCinemaExtras: true, hasCarryHandle: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Small Matinee Tub',
            values: { colorway: 'classic_red', bucketHeight: 0.26, fillRatio: 0.50, hasCinemaExtras: false, hasCarryHandle: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Jumbo Caramel Collector',
            values: { colorway: 'caramel_gold', bucketHeight: 0.42, fillRatio: 1.0, hasCinemaExtras: true, hasCarryHandle: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Midnight Premiere Tub',
            values: { colorway: 'royal_blue', bucketHeight: 0.34, fillRatio: 0.88, hasCinemaExtras: true, hasCarryHandle: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Blue Bail-Handle Tub',
            values: { colorway: 'royal_blue', bucketHeight: 0.32, fillRatio: 0.78, hasCinemaExtras: false, hasCarryHandle: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cinema_soda_cup', 'gourmet_hotdog_tray', 'buttered_pretzel_basket', 'retro_candy_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        makeSmoothBlob, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'royal_blue', 'caramel_gold'], 'classic_red');
    const bucketHeight = clamp(options.bucketHeight, 0.26, 0.44, 0.34);
    const fillRatio = clamp(options.fillRatio, 0.45, 1.0, 0.85);
    const hasCinemaExtras = options.hasCinemaExtras !== undefined ? Boolean(options.hasCinemaExtras) : true;
    const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, bucketHeight, fillRatio, hasCinemaExtras, hasCarryHandle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_red: {
            cream: '#FFF6E5', stripe: '#C93B4B', rim: '#FFF9EE', hardware: '#D4A24C',
            popcorn: '#FBE7A1', hull: '#D4953A', butter: '#FFC13B', ticket: '#F4D37E', glow: '#FF9E2C'
        },
        royal_blue: {
            cream: '#F4F7FC', stripe: '#2F6FD6', rim: '#FFFFFF', hardware: '#B8C4D0',
            popcorn: '#FCEBA8', hull: '#C98A36', butter: '#FFD147', ticket: '#FF8A80', glow: '#00E5FF'
        },
        caramel_gold: {
            cream: '#F9EBD2', stripe: '#8C4A22', rim: '#F2C97D', hardware: '#D4A24C',
            popcorn: '#F2C66D', hull: '#A45A20', butter: '#C96D1E', ticket: '#FFE08A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;

    const bodyH = bucketHeight * S;
    const rBot = 0.105 * S;
    const rTop = 0.148 * S;
    const wallT = 0.012 * S;
    const moundPeakH = (0.042 + 0.072 * fillRatio) * S;
    const moundBaseY = bodyH - (0.068 - 0.056 * fillRatio) * S;

    const L = strictLayout({
        S,
        bodyH,
        rBot,
        rTop,
        rMid: (rBot + rTop) * 0.5,
        wallT,
        moundBaseY,
        moundPeakH,
        moundPeakY: moundBaseY + moundPeakH,
        coneTilt: Math.atan2(rTop - rBot, bodyH),
        badgeY: bodyH * 0.54,
        rBadge: Math.min(0.064 * S, bodyH * 0.21),
        rKernel: 0.024 * S,
        rHandleWire: 0.0055 * S
    });

    const evalBucketR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        return L.rBot + (L.rTop - L.rBot) * u;
    };

    const matCream = makeMat('mat_bucket_cream', 'primary_surface', {
        color: pal.cream, roughness: 0.78, metalness: 0.0, aoMode: 'warm', microKind: 'cloth', weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_bucket_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matRim = makeMat('mat_bucket_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matPopcorn = makeMat('mat_popcorn_puff', 'organic_skin', {
        color: pal.popcorn, roughness: 0.84, metalness: 0.0, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.06
    });
    const matHull = makeMat('mat_popcorn_hull', 'organic_skin', {
        color: pal.hull, roughness: 0.72, metalness: 0.0, aoMode: 'warm'
    });
    const matButter = makeMat('mat_butter_glaze', 'organic_skin', {
        color: pal.butter, roughness: 0.15, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matHardware = makeMat('mat_bucket_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTicket = makeMat('mat_cinema_ticket', 'cloth_accent', {
        color: pal.ticket, roughness: 0.80, metalness: 0.0, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_marquee_stud', 'emissive_core', {
        color: pal.glow, roughness: 0.18, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const matFrontBadge = makeCanvasDecal('mat_popcorn_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.02;
        ctx.setLineDash([12, 10]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = pal.stripe;
        ctx.font = `900 ${Math.round(w * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POPCORN', cx, cy - h * 0.04, w * 0.68);

        ctx.fillStyle = '#6E4726';
        ctx.font = `700 ${Math.round(w * 0.085)}px sans-serif`;
        ctx.fillText('FRESH & HOT', cx, cy + h * 0.16, w * 0.60);

        ctx.fillStyle = '#D4A24C';
        for (const sx of [-0.18, 0, 0.18]) {
            ctx.beginPath();
            ctx.arc(cx + w * sx, cy - h * 0.24, w * 0.026, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 512, roughness: 0.45, metalness: 0.04, clipCircle: true });

    const matTicketDecal = makeCanvasDecal('mat_ticket_print', (ctx, w, h) => {
        ctx.fillStyle = pal.ticket;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#C93B4B';
        ctx.font = `900 ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ADMIT', w * 0.5, h * 0.36, w * 0.72);
        ctx.fillText('ONE', w * 0.5, h * 0.62, w * 0.72);
        ctx.fillStyle = '#6E4726';
        ctx.font = `700 ${Math.round(w * 0.09)}px monospace`;
        ctx.fillText('NO. 0428', w * 0.5, h * 0.82, w * 0.70);
    }, { width: 256, height: 384, roughness: 0.76, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        if (matByName.mat_bucket_cream) matByName.mat_bucket_cream.color.set(p.cream);
        if (matByName.mat_bucket_stripe) matByName.mat_bucket_stripe.color.set(p.stripe);
        if (matByName.mat_bucket_rim) matByName.mat_bucket_rim.color.set(p.rim);
        if (matByName.mat_bucket_hardware) matByName.mat_bucket_hardware.color.set(p.hardware);
        if (matByName.mat_popcorn_puff) matByName.mat_popcorn_puff.color.set(p.popcorn);
        if (matByName.mat_popcorn_hull) matByName.mat_popcorn_hull.color.set(p.hull);
        if (matByName.mat_butter_glaze) matByName.mat_butter_glaze.color.set(p.butter);
        if (matByName.mat_cinema_ticket) matByName.mat_cinema_ticket.color.set(p.ticket);
        if (matByName.mat_marquee_stud) {
            matByName.mat_marquee_stud.color.set(p.glow);
            setDayEmissive(matByName.mat_marquee_stud, p.glow, 0.18);
            setNightEmissive(matByName.mat_marquee_stud, p.glow, 1.35);
        }
    });

    // Primary: Hollow watertight tapered bucket shell
    const bucketGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rBot * 0.84, 0.008 * S],
        [L.rBot * 0.92, 0],
        [L.rBot, 0],
        [L.rTop, L.bodyH - 0.008 * S],
        [L.rTop - L.wallT, L.bodyH - 0.008 * S],
        [L.rBot - L.wallT, 0.018 * S],
        [0, 0.018 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('bucket_body', bucketGeo, matCream)));
    bucketGeo.dispose();

    // Secondary: 8 sculpted vertical carnival stripes around 360 deg
    const stripeCount = 8;
    for (let i = 0; i < stripeCount; i++) {
        const ang = ((i + 0.5) / stripeCount) * Math.PI * 2;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 4; k++) {
            const u = k / 4;
            const y = 0.018 * S + u * (L.bodyH - 0.036 * S);
            const r = evalBucketR(y) + 0.002 * S;
            pts.push([ca * r, y, sa * r]);
            rads.push((0.020 + 0.008 * u) * S);
        }
        const stripeGeo = makeTaperedTube(pts, rads, 6, 6, {
            profile: 'strap',
            aspect: 0.24,
            normalHint: [ca, 0, sa],
            capEnds: true
        });
        animGroup.add(makeMesh(`bucket_stripe_${i + 1}`, stripeGeo, matStripe));
        stripeGeo.dispose();
    }

    // Secondary: Chunky rolled top lip & reinforced base trim ring
    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTop - L.wallT * 1.1, L.bodyH - 0.014 * S],
        [L.rTop + 0.005 * S, L.bodyH - 0.016 * S],
        [L.rTop + 0.014 * S, L.bodyH - 0.004 * S],
        [L.rTop + 0.014 * S, L.bodyH + 0.008 * S],
        [L.rTop + 0.002 * S, L.bodyH + 0.016 * S],
        [L.rTop - L.wallT * 1.15, L.bodyH + 0.008 * S],
        [L.rTop - L.wallT * 1.15, L.bodyH - 0.014 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('bucket_rolled_rim', lipGeo, matRim)));
    lipGeo.dispose();

    const baseTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBot * 0.94, 0.002 * S],
        [L.rBot + 0.007 * S, 0.004 * S],
        [L.rBot + 0.009 * S, 0.022 * S],
        [L.rBot - 0.002 * S, 0.024 * S]
    ], 24));
    animGroup.add(makeMesh('bucket_base_trim', baseTrimGeo, matStripe));
    baseTrimGeo.dispose();

    // Secondary: Front cinema medallion plaque + brass bezel + 512px decal + marquee studs
    const frontBadgeGroup = makeGroup('front_badge_group');
    frontBadgeGroup.position.set(0, L.badgeY, evalBucketR(L.badgeY) + 0.006 * S);
    frontBadgeGroup.rotation.x = -L.coneTilt;
    animGroup.add(frontBadgeGroup);

    const badgeDiscGeo = makeLatheProfile([
        [0, -0.009 * S], [L.rBadge * 0.96, -0.009 * S],
        [L.rBadge, -0.004 * S], [L.rBadge, 0.006 * S],
        [L.rBadge * 0.92, 0.009 * S], [0, 0.009 * S]
    ], 20);
    badgeDiscGeo.rotateX(Math.PI * 0.5);
    const badgeDisc = markNamedPart(makeMesh('bucket_front_plaque', badgeDiscGeo, matRim));
    frontBadgeGroup.add(badgeDisc);
    badgeDiscGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBadge * 0.91, -0.004 * S], [L.rBadge * 1.07, -0.004 * S],
        [L.rBadge * 1.09, 0.005 * S], [L.rBadge * 0.96, 0.012 * S],
        [L.rBadge * 0.88, 0.008 * S]
    ], 20));
    bezelGeo.rotateX(Math.PI * 0.5);
    frontBadgeGroup.add(makeMesh('bucket_front_bezel', bezelGeo, matHardware));
    bezelGeo.dispose();

    mountSurfaceDecal('bucket_front_decal', badgeDisc, matFrontBadge, [L.rBadge * 1.72, L.rBadge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: frontBadgeGroup
    });

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`marquee_stud_${i + 1}`, studGeo, matGlow, false);
        stud.position.set(Math.cos(a) * L.rBadge * 1.03, Math.sin(a) * L.rBadge * 1.03, 0.007 * S);
        frontBadgeGroup.add(stud);
    }

    // Back_34 detail: small embossed back seal medallion + twin rivets
    const backSealGroup = makeGroup('back_seal_group');
    backSealGroup.position.set(0, L.badgeY, -(evalBucketR(L.badgeY) + 0.004 * S));
    backSealGroup.rotation.set(L.coneTilt, Math.PI, 0);
    animGroup.add(backSealGroup);

    const backSealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.016 * S, 0.006 * S, 2, 2.3));
    backSealGroup.add(makeMesh('bucket_back_emblem', backSealGeo, matHardware));
    backSealGeo.dispose();

    for (const [si, sx] of [-0.024, 0.024].entries()) {
        const bStud = makeMesh(`back_marquee_stud_${si + 1}`, studGeo, matGlow, false);
        bStud.position.set(sx * S, 0, 0.008 * S);
        backSealGroup.add(bStud);
    }
    studGeo.dispose();

    // Hero: Inner opaque popcorn mound bed (prevents hollow gaps)
    const bedGeo = makeLatheProfile([
        [0, L.bodyH * 0.42],
        [evalBucketR(L.bodyH * 0.45) - L.wallT * 0.8, L.bodyH * 0.45],
        [L.rTop - L.wallT * 0.75, Math.min(L.bodyH - 0.006 * S, L.moundBaseY + 0.004 * S)],
        [L.rTop * 0.78, L.moundBaseY + L.moundPeakH * 0.42],
        [L.rTop * 0.44, L.moundBaseY + L.moundPeakH * 0.76],
        [0, L.moundBaseY + L.moundPeakH * 0.88]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('popcorn_mound_base', bedGeo, matPopcorn)));
    bedGeo.dispose();

    // Hero: 22 sculpted puffy popcorn kernels in 3 concentric tiers + glossy butter glaze
    const kernelSpecs = [];
    const outerCount = 11;
    for (let i = 0; i < outerCount; i++) {
        const a = (i / outerCount) * Math.PI * 2 + (rand() - 0.5) * 0.16;
        const rad = L.rTop * (0.68 + rand() * 0.14);
        const y = L.moundBaseY + L.moundPeakH * (0.12 + rand() * 0.24);
        kernelSpecs.push([Math.cos(a) * rad, y, Math.sin(a) * rad, 0.92 + rand() * 0.26]);
    }
    const midCount = 7;
    for (let i = 0; i < midCount; i++) {
        const a = ((i + 0.4) / midCount) * Math.PI * 2 + (rand() - 0.5) * 0.20;
        const rad = L.rTop * (0.36 + rand() * 0.14);
        const y = L.moundBaseY + L.moundPeakH * (0.48 + rand() * 0.22);
        kernelSpecs.push([Math.cos(a) * rad, y, Math.sin(a) * rad, 0.95 + rand() * 0.28]);
    }
    const topCount = 4;
    for (let i = 0; i < topCount; i++) {
        const a = (i / topCount) * Math.PI * 2 + 0.35;
        const rad = i === 0 ? 0.006 * S : L.rTop * 0.18;
        const y = L.moundBaseY + L.moundPeakH * (i === 0 ? 0.94 : 0.78 + rand() * 0.10);
        kernelSpecs.push([Math.cos(a) * rad, y, Math.sin(a) * rad, 1.0 + rand() * 0.22]);
    }

    const kernelGeos = [0, 1, 2, 3].map((v) =>
        makeSmoothBlob(L.rKernel, {
            wSeg: 8, hSeg: 6, amp: 0.28, freq: 2.8 + v * 0.35,
            scaleX: 1.08 - v * 0.04, scaleY: 0.92 + v * 0.05, scaleZ: 1.04, seed: 101 + v * 37
        })
    );

    kernelSpecs.forEach(([kx, ky, kz, ks], idx) => {
        const kMesh = makeMesh(`popcorn_kernel_${idx + 1}`, kernelGeos[idx % kernelGeos.length], matPopcorn);
        kMesh.position.set(kx, ky, kz);
        kMesh.rotation.set((rand() - 0.5) * 2.4, rand() * Math.PI * 2, (rand() - 0.5) * 2.4);
        kMesh.scale.setScalar(ks);
        animGroup.add(kMesh);
    });

    // Tertiary: Roasted kernel hull nubs nestled between top kernels
    const hullGeo = makeSmoothBlob(L.rKernel * 0.42, { wSeg: 6, hSeg: 5, amp: 0.18, freq: 2.2, scaleY: 0.75, seed: 311 });
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.22;
        const rad = L.rTop * (0.24 + (i % 2) * 0.26);
        const hMesh = makeMesh(`popcorn_hull_${i + 1}`, hullGeo, matHull);
        hMesh.position.set(Math.cos(a) * rad, L.moundBaseY + L.moundPeakH * (0.64 - (i % 2) * 0.18), Math.sin(a) * rad);
        hMesh.rotation.set((rand() - 0.5) * 1.2, rand() * Math.PI, (rand() - 0.5) * 1.2);
        animGroup.add(hMesh);
    }
    hullGeo.dispose();

    // Tertiary: Glossy melted butter / caramel drizzle ribbons & droplets on crown
    const butterDropGeo = makeSmoothBlob(L.rKernel * 0.48, { wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.1, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.15, seed: 509 });
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.012, 0.98, 0.018, 1.05],
        [2, -0.042, 0.76, 0.036, 0.92],
        [3, 0.048, 0.72, -0.028, 0.88],
        [4, -0.022, 0.84, -0.044, 0.95],
        [5, 0.008, 0.60, 0.072, 0.80]
    ]) {
        const drop = makeMesh(`butter_glaze_drop_${bi}`, butterDropGeo, matButter);
        drop.position.set(bx * S, L.moundBaseY + L.moundPeakH * byFrac, bz * S);
        drop.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI * 2, (rand() - 0.5) * 0.35);
        drop.scale.setScalar(bs);
        animGroup.add(drop);
    }
    butterDropGeo.dispose();

    for (let d = 0; d < 2; d++) {
        const dir = d === 0 ? 1 : -1;
        const drizzlePts = [
            [dir * 0.012 * S, L.moundBaseY + L.moundPeakH * 0.95, dir * 0.006 * S],
            [dir * 0.045 * S, L.moundBaseY + L.moundPeakH * 0.74, dir * 0.032 * S],
            [dir * 0.076 * S, L.moundBaseY + L.moundPeakH * 0.42, dir * 0.046 * S]
        ];
        const drizzleGeo = makeTaperedTube(drizzlePts, [0.007 * S, 0.006 * S, 0.0035 * S], 8, 6, {
            profile: 'ribbon', aspect: 0.55, capEnds: true
        });
        animGroup.add(makeMesh(`butter_drizzle_${d + 1}`, drizzleGeo, matButter));
        drizzleGeo.dispose();
    }

    // Structure Knob 1: Vintage cinema ticket tucked into rim + side grip tabs + 3 spilled floor kernels
    if (hasCinemaExtras) {
        const ticketGroup = makeGroup('cinema_ticket_group');
        ticketGroup.position.set(-L.rTop * 0.62, L.bodyH + 0.022 * S, -L.rTop * 0.42);
        ticketGroup.rotation.set(-0.24, 0.62, 0.28);
        animGroup.add(ticketGroup);

        const ticketGeo = makeRoundedBox(0.056 * S, 0.088 * S, 0.005 * S, 0.002 * S, 1, 2.2);
        const ticketMesh = markNamedPart(makeMesh('cinema_ticket_stub', ticketGeo, matTicket));
        ticketGroup.add(ticketMesh);
        ticketGeo.dispose();

        mountSurfaceDecal('cinema_ticket_decal', ticketMesh, matTicketDecal, [0.050 * S, 0.080 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0025, parent: ticketGroup
        });

        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.044 * S, 0.005 * S, 2, 2.3));
        for (const [ti, sgn] of [-1, 1].entries()) {
            const tab = makeMesh(`bucket_grip_tab_${ti + 1}`, tabGeo, matRim);
            tab.position.set(sgn * (L.rTop - 0.004 * S), L.bodyH - 0.044 * S, 0);
            tab.rotation.z = -sgn * L.coneTilt;
            animGroup.add(tab);
        }
        tabGeo.dispose();

        for (const [si, sx, sz, sc] of [
            [1, L.rBot + 0.034 * S, 0.056 * S, 0.88],
            [2, L.rBot + 0.052 * S, 0.018 * S, 0.78],
            [3, -(L.rBot + 0.038 * S), 0.042 * S, 0.84]
        ]) {
            const spill = makeMesh(`spilled_kernel_${si}`, kernelGeos[si % kernelGeos.length], matPopcorn);
            spill.position.set(sx, L.rKernel * 0.74 * sc, sz);
            spill.rotation.set(0.18 * si, si * 1.4, -0.15 * si);
            spill.scale.set(sc, sc * 0.82, sc);
            animGroup.add(spill);
        }
    }

    kernelGeos.forEach((g) => g.dispose());

    // Structure Knob 2: Arched metallic carry bail handle + side ear lugs + top grip sleeve
    if (hasCarryHandle) {
        const lugY = L.bodyH - 0.022 * S;
        const lugR = evalBucketR(lugY);
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, 0.026 * S, 0.005 * S, 2, 2.4));
        const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (const [li, sgn] of [-1, 1].entries()) {
            const lug = makeMesh(`handle_ear_lug_${li + 1}`, lugGeo, matHardware);
            lug.position.set(sgn * (lugR + 0.004 * S), lugY, 0);
            animGroup.add(lug);

            const riv = makeMesh(`handle_lug_rivet_${li + 1}`, rivetGeo, matHardware);
            riv.position.set(sgn * (lugR + 0.013 * S), lugY, 0);
            animGroup.add(riv);
        }
        lugGeo.dispose();
        rivetGeo.dispose();

        const handlePeakY = L.moundPeakY + 0.068 * S;
        const archPts = [];
        const archSteps = 12;
        for (let k = 0; k <= archSteps; k++) {
            const u = k / archSteps;
            const theta = Math.PI * (1 - u);
            const x = Math.cos(theta) * (lugR + 0.012 * S);
            const y = lugY + Math.sin(theta) * (handlePeakY - lugY);
            archPts.push([x, y, 0]);
        }
        const bailGeo = makeTaperedTube(archPts, L.rHandleWire, 18, 8, { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh('bucket_carry_handle', bailGeo, matHardware)));
        bailGeo.dispose();

        const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.044 * S], [0.011 * S, -0.044 * S], [0.014 * S, -0.028 * S],
            [0.014 * S, 0.028 * S], [0.011 * S, 0.044 * S], [0, 0.044 * S]
        ], 12));
        sleeveGeo.rotateZ(-Math.PI * 0.5);
        const sleeve = makeMesh('handle_grip_sleeve', sleeveGeo, matStripe);
        sleeve.position.set(0, handlePeakY, 0);
        animGroup.add(sleeve);
        sleeveGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_popcorn_bucket', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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